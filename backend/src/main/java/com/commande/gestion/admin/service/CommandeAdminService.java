package com.commande.gestion.admin.service;

import com.commande.gestion.admin.dto.request.CommandeFilterRequest;
import com.commande.gestion.admin.dto.response.CommandeAdminResponse;
import com.commande.gestion.admin.dto.response.CommandeDetailResponse;
import com.commande.gestion.admin.dto.response.CommandeStatsResponse;
import com.commande.gestion.admin.dto.response.HistoriqueStatutResponse;
import com.commande.gestion.admin.specification.CommandeSpecification;
import com.commande.gestion.entity.*;
import com.commande.gestion.entity.enums.AnnuleePar;
import com.commande.gestion.entity.enums.NotificationType;
import com.commande.gestion.entity.enums.StatusCommande;
import com.commande.gestion.entity.enums.TypeMouvementStock;
import com.commande.gestion.exception.*;
import com.commande.gestion.mapper.CommandeMapper;
import com.commande.gestion.repository.*;
import com.commande.gestion.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class CommandeAdminService {

    private final CommandeRepository commandeRepository;
    private final LigneCommandeRepository ligneCommandeRepository;
    private final ArticleRepository articleRepository;
    private final HistoriqueStatutCommandeRepository historiqueStatutRepository;
    private final MouvementStockRepository mouvementStockRepository;
    private final NotificationService notificationService;

    public Page<CommandeAdminResponse> listerCommandes(CommandeFilterRequest filter, Pageable pageable) {
        var spec = CommandeSpecification.withFilter(filter);
        return commandeRepository.findAll(spec, pageable)
                .map(CommandeMapper::toAdminResponse);
    }

    public CommandeDetailResponse getCommandeDetail(Long commandeId) {
        Commande commande = commandeRepository.findByIdWithDetails(commandeId)
                .orElseThrow(() -> new CommandeNotFoundException(commandeId));
        return CommandeMapper.toDetailResponse(commande);
    }

    public CommandeStatsResponse getStats() {
        long totalCommandes = commandeRepository.count();
        long commandesEnAttente = commandeRepository.countByStatus(StatusCommande.EN_ATTENTE);
        long commandesValidees = commandeRepository.countByStatus(StatusCommande.VALIDEE);
        long commandesAnnulees = commandeRepository.countByStatus(StatusCommande.ANNULEE);

        BigDecimal montantTotalValide = commandeRepository.sumMontantTotalValidees();

        Double avgResult = commandeRepository.averageMontantValidees();
        BigDecimal panierMoyen = (avgResult != null) ? BigDecimal.valueOf(avgResult) : BigDecimal.ZERO;

        LocalDateTime debutJour = LocalDate.now().atStartOfDay();
        LocalDateTime finJour = LocalDate.now().atTime(LocalTime.MAX);
        long commandesAujourdHui = commandeRepository.countByDateCreationBetween(debutJour, finJour);

        BigDecimal tauxAnnulation = BigDecimal.ZERO;
        if (totalCommandes > 0) {
            tauxAnnulation = BigDecimal.valueOf(commandesAnnulees)
                    .multiply(BigDecimal.valueOf(100))
                    .divide(BigDecimal.valueOf(totalCommandes), 2, RoundingMode.HALF_UP);
        }

        return new CommandeStatsResponse(
                totalCommandes, commandesEnAttente, commandesValidees,
                commandesAnnulees, montantTotalValide, panierMoyen,
                commandesAujourdHui, tauxAnnulation
        );
    }

    @Transactional
    public void deleteCommande(Long id) {
        Commande cmd = commandeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Commande introuvable : " + id));

        if (cmd.peutEtreSupprimee()) {
            commandeRepository.delete(cmd);
        } else {
            throw new BusinessException("La commande #" + cmd.getReference() + " ne peut pas être supprimée pour le moment.");
        }
    }

    /**
     * Validation administrative (EN_ATTENTE -> VALIDEE)
     */
    @Transactional
    public void validateCommande(Long commandeId) {
        Commande commande = commandeRepository.findByIdForUpdate(commandeId)
                .orElseThrow(() -> new ResourceNotFoundException("Commande introuvable : " + commandeId));

        if (commande.getStatus() != StatusCommande.EN_ATTENTE) {
            throw new CommandeInvalideException("Seules les commandes en attente peuvent être validées. Statut actuel : " + commande.getStatus());
        }

        if (commande.isStockDeduit()) {
            throw new CommandeInvalideException("Le stock de cette commande a déjà été déduit.");
        }

        List<LigneCommande> lignes = ligneCommandeRepository.findLignesAvecPackEtArticle(commandeId);
        if (lignes.isEmpty()) {
            throw new CommandeInvalideException("Cette commande ne contient aucune ligne.");
        }

        // Regroupement par id d'article trié (TreeMap) pour prévenir les Deadlocks SQL
        Map<Long, Integer> uniteRequisesParArticle = new TreeMap<>();
        for (LigneCommande ligne : lignes) {
            Long articleId = ligne.getArticleEffectif().getId();
            uniteRequisesParArticle.merge(articleId, ligne.getQuantiteUnites(), Integer::sum);
        }

        // Verrouillage pessimiste + Déduction du stock
        for (Map.Entry<Long, Integer> entry : uniteRequisesParArticle.entrySet()) {
            Long articleId = entry.getKey();
            int uniteRequises = entry.getValue();

            Article article = articleRepository.findByIdForUpdate(articleId)
                    .orElseThrow(() -> new ResourceNotFoundException("Article introuvable : " + articleId));

            if (article.getStock() < uniteRequises) {
                throw new StockInsuffisantException(article.getLibelle(), article.getStock(), uniteRequises);
            }

            article.setStock(article.getStock() - uniteRequises);
            articleRepository.save(article);

            // Traçabilité du mouvement de stock (Sortie)
            mouvementStockRepository.save(MouvementStock.builder()
                    .article(article)
                    .quantite(-uniteRequises)
                    .typeMouvement(TypeMouvementStock.DEDUCTION_COMMANDE)
                    .referenceCommande(commande.getReference())
                    .build());
        }

        StatusCommande ancienStatut = commande.getStatus();
        commande.setStatus(StatusCommande.VALIDEE);
        commande.setStockDeduit(true);
        commande.setDateValidation(LocalDateTime.now());

        // Historique de la transition
        historiqueStatutRepository.save(HistoriqueStatutCommande.builder()
                .commande(commande)
                .ancienStatut(ancienStatut)
                .nouveauStatut(StatusCommande.VALIDEE)
                .effectuePar("ADMIN")
                .motif("Validation et allocation des stocks par l'administration")
                .build());

        // Notifier client
        notificationService.notifier(
                commande.getClient().getUtilisateur(),
                NotificationType.COMMANDE_VALIDEE,
                "Commande validée",
                "Votre commande #" + commande.getReference() + " a été validée."
        );

         commandeRepository.save(commande);
    }

    /**
     * Annulation administrative avec restauration du stock si nécessaire
     */
    @Transactional
    public void cancelCommande(Long id, String motif) {
        Commande commande = commandeRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new ResourceNotFoundException("Commande introuvable : " + id));

        if (commande.getStatus() == StatusCommande.ANNULEE) {
            throw new CommandeInvalideException("La commande est déjà annulée.");
        }

        // Si le stock a déjà été déduit (ex: statut était VALIDEE), on le restaure
        if (commande.isStockDeduit()) {
            List<LigneCommande> lignes = ligneCommandeRepository.findLignesAvecPackEtArticle(id);

            Map<Long, Integer> uniteARestaurer = new TreeMap<>();
            for (LigneCommande ligne : lignes) {
                Long articleId = ligne.getArticleEffectif().getId();
                uniteARestaurer.merge(articleId, ligne.getQuantiteUnites(), Integer::sum);
            }

            for (Map.Entry<Long, Integer> entry : uniteARestaurer.entrySet()) {
                Long articleId = entry.getKey();
                int quantiteRestauree = entry.getValue();

                Article article = articleRepository.findByIdForUpdate(articleId)
                        .orElseThrow(() -> new ResourceNotFoundException("Article introuvable : " + articleId));

                article.setStock(article.getStock() + quantiteRestauree);
                articleRepository.save(article);

                // Traçabilité du mouvement de stock (Entrée/Restauration)
                mouvementStockRepository.save(MouvementStock.builder()
                        .article(article)
                        .quantite(quantiteRestauree)
                        .typeMouvement(TypeMouvementStock.RESTAURATION_ANNULATION)
                        .referenceCommande(commande.getReference())
                        .build());
            }

            commande.setStockDeduit(false);
        }

        StatusCommande ancienStatut = commande.getStatus();
        commande.setStatus(StatusCommande.ANNULEE);
        commande.setDateAnnulation(LocalDateTime.now());
        commande.setAnnuleePar(AnnuleePar.ADMIN);
        commande.setMotifAnnulation(motif);

        historiqueStatutRepository.save(HistoriqueStatutCommande.builder()
                .commande(commande)
                .ancienStatut(ancienStatut)
                .nouveauStatut(StatusCommande.ANNULEE)
                .effectuePar("ADMIN")
                .motif(motif)
                .build());

        // Notifier client
        notificationService.notifier(
                commande.getClient().getUtilisateur(),
                NotificationType.COMMANDE_VALIDEE,
                "Commande annulée",
                "Votre commande #" + commande.getReference() + " a été annulée."
        );

         commandeRepository.save(commande);
    }

    // Historique
    public List<HistoriqueStatutResponse> getHistoriqueCommande(Long commandeId) {
        return historiqueStatutRepository.findByCommandeIdOrderByDateTransitionDesc(commandeId)
                .stream()
                .map(h -> new HistoriqueStatutResponse(
                        h.getId(),
                        h.getAncienStatut(),
                        h.getNouveauStatut(),
                        h.getDateTransition(),
                        h.getEffectuePar(),
                        h.getMotif()
                ))
                .toList();
    }
}