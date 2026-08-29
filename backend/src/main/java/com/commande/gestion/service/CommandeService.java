package com.commande.gestion.service;

import com.commande.gestion.admin.dto.response.HistoriqueStatutResponse;
import com.commande.gestion.admin.service.StockService;
import com.commande.gestion.dto.CreateCommandeRequest;
import com.commande.gestion.dto.commande.*;
import com.commande.gestion.entity.*;
import com.commande.gestion.entity.enums.*;
import com.commande.gestion.exception.CommandeInvalideException;
import com.commande.gestion.exception.PackIndisponibleException;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.exception.StockInsuffisantException;
import com.commande.gestion.mapper.CommandeMapper;
import com.commande.gestion.repository.*;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
// facture --- OpenPDF
import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
// OpenPDF
import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CommandeService {

    private final PackRepository packRepository;
    private final ArticleRepository articleRepository;
    private final CommandeRepository commandeRepository;
    private final ClientService clientService;
    private final CurrentUserService currentUserService;
    private final LigneCommandeRepository ligneCommandeRepository;
    private final HistoriqueStatutCommandeRepository historiqueStatutRepository;
    private final MouvementStockRepository mouvementStockRepository;
    private final NotificationService notificationService;
    private final UtilisateurRepository utilisateurRepository;

    @Transactional
    public Commande creerCommande(CreateCommandeRequest request) {
        if (request.lignes() == null || request.lignes().isEmpty()) {
            throw new IllegalArgumentException("La commande ne contient aucune ligne.");
        }

        Client client = clientService.getByUserEmail(currentUserService.getUsername());
        Utilisateur u = utilisateurRepository.findByRole(Role.ADMIN).getFirst();

        Commande commande = new Commande();
        commande.setClient(client);
        commande.setStatus(StatusCommande.EN_ATTENTE);
        commande.setStockDeduit(false); // Le stock sera déduit lors de la validation administrative

        double montantTotal = 0.0;

        for (CreateCommandeRequest.LigneRequest ligneReq : request.lignes()) {
            if (ligneReq.quantite() == null || ligneReq.quantite() <= 0) {
                throw new IllegalArgumentException("Quantité invalide pour le pack " + ligneReq.packId());
            }

            Pack pack = packRepository.findById(ligneReq.packId())
                    .orElseThrow(() -> new ResourceNotFoundException("Pack introuvable : " + ligneReq.packId()));

            if (pack.getStatus() != StatusPack.ACTIF) {
                throw new PackIndisponibleException("Le pack n'est plus disponible.");
            }

            Article article = articleRepository.findById(pack.getArticle().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Article introuvable"));

            // Vérification simple de disponibilité (sans déduire à ce stade)
            int uniteRequises = pack.getQuantity() * ligneReq.quantite();
            if (article.getStock() < uniteRequises) {
                Utilisateur us = utilisateurRepository.findByRole(Role.ADMIN).getFirst();

                notificationService.notifier(
                        us,
                        NotificationType.STOCK_FAIBLE,
                        "Stock faible",
                        "L'article #" + article.getReference() +" a un faible stock",
                        NotificationPriorite.URGENT
                );
                throw new StockInsuffisantException(article.getLibelle(), article.getStock(), uniteRequises);
            }

            LigneCommande ligne = LigneCommande.builder()
                    .commande(commande)
                    .article(article)
                    .pack(pack)
                    .prixUnitaire(pack.getPrix())
                    .quantite(ligneReq.quantite())
                    .build();

            commande.getLignesCommande().add(ligne);
            montantTotal += pack.getPrix() * ligneReq.quantite();
        }

        commande.setMontantTotal(montantTotal);

        LocalDateTime now = LocalDateTime.now();
        String refUnique = String.format("CMD-%04d%02d%02d-%06d",
                now.getYear(), now.getMonthValue(), now.getDayOfMonth(),
                System.currentTimeMillis() % 1000000);

        commande.setReference(refUnique);

        Commande cmd = commandeRepository.save(commande);

        // Traçabilité de la création
        historiqueStatutRepository.save(HistoriqueStatutCommande.builder()
                .commande(commande)
                .ancienStatut(null)
                .nouveauStatut(StatusCommande.EN_ATTENTE)
                .effectuePar(client.getUtilisateur().getEmail())
                .motif("Création de la commande par le client")
                .build());

        // notifier l'admin
        notificationService.notifier( u ,
                NotificationType.COMMANDE_CREEE,
                "Nouvelle commande",
                "La commande #" + cmd.getReference() + " est recement créé",
                NotificationPriorite.IMPORTANT
                );

        return cmd;
    }

    /**
     * Annulation d'une commande par le client (uniquement si elle est EN_ATTENTE).
     */
    @Transactional
    public void annulerCommandeParClient(Long commandeId, String motif) {
        String clientEmail = currentUserService.getUsername();
        Utilisateur u = utilisateurRepository.findByRole(Role.ADMIN).getFirst();

        Commande commande = commandeRepository.findByIdForUpdate(commandeId)
                .orElseThrow(() -> new ResourceNotFoundException("Commande introuvable : " + commandeId));

        if (!commande.getClient().getUtilisateur().getEmail().equals(clientEmail)) {
            throw new IllegalArgumentException("Vous n'êtes pas autorisé à modifier cette commande.");
        }

        if (commande.getStatus() != StatusCommande.EN_ATTENTE) {
            throw new CommandeInvalideException("Seule une commande en attente peut être annulée.");
        }

        StatusCommande ancienStatut = commande.getStatus();
        commande.setStatus(StatusCommande.ANNULEE);
        commande.setDateAnnulation(LocalDateTime.now());
        commande.setAnnuleePar(AnnuleePar.CLINET); // Alignement avec votre Enum AnnuleePar
        commande.setMotifAnnulation(motif);

        historiqueStatutRepository.save(HistoriqueStatutCommande.builder()
                .commande(commande)
                .ancienStatut(ancienStatut)
                .nouveauStatut(StatusCommande.ANNULEE)
                .effectuePar(clientEmail)
                .motif(motif)
                .build());

        notificationService.notifier(
                u,
                NotificationType.COMMANDE_ANNULEE,
                "Commande annulée",
                "Cette commande #" + commande.getReference()  +" est recement annulée",
                NotificationPriorite.IMPORTANT
        );
        commandeRepository.save(commande);
    }

    @Transactional
    public Page<CommandesResponseDto> getCommandesDuClient(String sts, String search, String email, Pageable pageable) {
        StatusCommande status = resolveStatus(sts);
        String reference = search.isEmpty() ? null : search;

        Page<CommandeSummaryView> page = commandeRepository.findSummaryByClientEmail(email, reference, status, pageable);

        List<Long> ids = page.getContent().stream().map(CommandeSummaryView::getId).toList();
        if (ids.isEmpty()) {
            return page.map(CommandeMapper::toDtoSansLignes);
        }

        List<LigneCommandeView> lignes = ligneCommandeRepository.findByCommandeIdIn(ids);
        Map<Long, List<LigneCommandeView>> lignesParCommande =
                lignes.stream().collect(Collectors.groupingBy(LigneCommandeView::getCommandeId));

        return page.map(c -> CommandeMapper.toDto(c, lignesParCommande.getOrDefault(c.getId(), List.of())));
    }

    @Transactional
    public Map getStats(String email) {
        StatsGlobalesView globales = commandeRepository.getStatsGlobales(email);
//        List<StatutCountView> parStatut = commandeRepository.getRepartitionParStatut(email);
//        List<TopArticleView> topArticles = ligneCommandeRepository.getTopArticles(email, PageRequest.of(0, 5));

        List<StatutCountView> parStatutBrut = commandeRepository.getRepartitionParStatut(email);

        // index rapide statut -> count pour un lookup O(1)
        Map<StatusCommande, Long> countsParStatut = parStatutBrut.stream()
                .collect(Collectors.toMap(StatutCountView::getStatus, StatutCountView::getTotal));

        // on complète avec TOUS les statuts de l'enum, à 0 si absent des résultats
        List<StatsResponseDto.RepartitionStatut> parStatut = Arrays.stream(StatusCommande.values())
                .map(status -> new StatsResponseDto.RepartitionStatut(
                        status,
                        countsParStatut.getOrDefault(status, 0L)
                ))
                .toList();
        return Map.of("globales", globales, "parStatus", parStatut);
    }

    private StatusCommande resolveStatus(String statusParam) {
        if (statusParam == null || statusParam.isBlank() || "TOUTES".equalsIgnoreCase(statusParam)) {
            return null;
        }
        try {
            return StatusCommande.valueOf(statusParam.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Statut invalide : " + statusParam);
        }
    }

    /**
     * Annulation clientele avec restauration du stock si nécessaire
     */
    @Transactional
    public Commande cancelCommande(Long id, String motif) {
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
                .effectuePar(AnnuleePar.CLINET.name())
                .motif(motif)
                .build());

        return commandeRepository.save(commande);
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

    // facture
    @Transactional
    public byte[] genererFacturePdf(Long id) {
        String clientEmail = currentUserService.getUsername();

        Commande commande = commandeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Commande introuvable : " + id));

        if (!commande.getClient().getUtilisateur().getEmail().equals(clientEmail)) {
            throw new IllegalArgumentException("Non autorisé à accéder à cette facture.");
        }

        if (commande.getStatus() != StatusCommande.VALIDEE) {
            throw new CommandeInvalideException("La facture n'est disponible que pour les commandes validées.");
        }

        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            Document document = new Document();
            PdfWriter.getInstance(document, baos);
            document.open();

            // Polices personnalisées
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18, Color.BLACK);
            Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12, Color.DARK_GRAY);
            Font normalFont = FontFactory.getFont(FontFactory.HELVETICA, 11, Color.BLACK);

            // En-tête du document
            Paragraph titre = new Paragraph("FACTURE", titleFont);
            titre.setAlignment(Element.ALIGN_CENTER);
            titre.setSpacingAfter(20);
            document.add(titre);

            // Informations de la commande
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");
            String dateCreation = commande.getDateCreation() != null ? commande.getDateCreation().format(formatter) : "N/A";

            document.add(new Paragraph("Référence : " + commande.getReference(), normalFont));
            document.add(new Paragraph("Date : " + dateCreation, normalFont));
            document.add(new Paragraph("Client : " + clientEmail, normalFont));
            document.add(new Paragraph(" ")); // Espace

            // Tableau des articles
            PdfPTable table = new PdfPTable(4); // 4 colonnes
            table.setWidthPercentage(100);
            table.setSpacingBefore(10f);
            table.setSpacingAfter(10f);

            // Largeur relative des colonnes (ex: Article plus large)
            float[] columnWidths = {4f, 2f, 2f, 2f};
            table.setWidths(columnWidths);

            // En-têtes du tableau
            String[] headers = {"Article reference", "Quantité (Packs)", "Prix Unitaire (DH)", "Total (DH)"};
            for (String header : headers) {
                PdfPCell cell = new PdfPCell(new Phrase(header, headerFont));
                cell.setHorizontalAlignment(Element.ALIGN_CENTER);
                cell.setBackgroundColor(Color.LIGHT_GRAY);
                cell.setPadding(8);
                table.addCell(cell);
            }

            // Remplissage des lignes de la commande
            for (LigneCommande ligne : commande.getLignesCommande()) {
                // Colonne 1: Article (Libellé + Format si disponible)
                String libelle = ligne.getArticle() != null ? ligne.getArticle().getReference() : "Article inconnu";
                PdfPCell cellArticle = new PdfPCell(new Phrase(libelle, normalFont));
                cellArticle.setPadding(5);
                table.addCell(cellArticle);

                // Colonne 2: Quantité
                PdfPCell cellQte = new PdfPCell(new Phrase(String.valueOf(ligne.getQuantite()), normalFont));
                cellQte.setHorizontalAlignment(Element.ALIGN_CENTER);
                cellQte.setPadding(5);
                table.addCell(cellQte);

                // Colonne 3: Prix unitaire
                double prixUnitaire = ligne.getPrixUnitaire() != null ? ligne.getPrixUnitaire() : 0.0;
                PdfPCell cellPrix = new PdfPCell(new Phrase(String.format("%.2f", prixUnitaire), normalFont));
                cellPrix.setHorizontalAlignment(Element.ALIGN_RIGHT);
                cellPrix.setPadding(5);
                table.addCell(cellPrix);

                // Colonne 4: Total ligne (Quantité * Prix unitaire)
                double totalLigne = prixUnitaire * ligne.getQuantite();
                PdfPCell cellTotal = new PdfPCell(new Phrase(String.format("%.2f", totalLigne), normalFont));
                cellTotal.setHorizontalAlignment(Element.ALIGN_RIGHT);
                cellTotal.setPadding(5);
                table.addCell(cellTotal);
            }

            document.add(table);

            // Récapitulatif Total
            Paragraph totalParagraph = new Paragraph("Total TTC : " + String.format("%.2f", commande.getMontantTotal()) + " DH", titleFont);
            totalParagraph.setAlignment(Element.ALIGN_RIGHT);
            totalParagraph.setSpacingBefore(20);
            document.add(totalParagraph);

            document.close();
            return baos.toByteArray();

        } catch (DocumentException e) {
            throw new RuntimeException("Erreur de formatage lors de la génération du PDF", e);
        } catch (Exception e) {
            throw new RuntimeException("Erreur inattendue lors de la génération de la facture PDF", e);
        }
    }
}