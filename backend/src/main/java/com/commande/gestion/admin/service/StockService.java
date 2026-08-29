package com.commande.gestion.admin.service;
import com.commande.gestion.entity.Article;
import com.commande.gestion.entity.LigneCommande;
import com.commande.gestion.entity.Notification;
import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.entity.enums.NotificationPriorite;
import com.commande.gestion.entity.enums.NotificationType;
import com.commande.gestion.entity.enums.Role;
import com.commande.gestion.exception.StockInsuffisantException;
import com.commande.gestion.repository.UtilisateurRepository;
import com.commande.gestion.service.NotificationService;
import com.commande.gestion.service.UtilisateurService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class StockService {

    /**
     * Vérifie la disponibilité du stock pour une ligne de commande.
     * @throws StockInsuffisantException si le stock est insuffisant
     */
    private final NotificationService notificationService;
    private final UtilisateurRepository utilisateurRepository;

    public void verifierDisponibilite(LigneCommande ligne) {
        Article article = ligne.getArticleEffectif();
        if (article == null) {
            throw new IllegalStateException("Article effectif non résolu pour la ligne " + ligne.getId());
        }

        int quantiteNecessaire = ligne.getQuantiteUnites();
        if (article.getStock() < quantiteNecessaire) {
            Utilisateur u = utilisateurRepository.findByRole(Role.ADMIN).getFirst();

            notificationService.notifier(
                    u,
                    NotificationType.STOCK_FAIBLE,
                    "Stock faible",
                    "L'article #" + article.getReference() +" a un faible stock",
                    NotificationPriorite.URGENT
            );

            throw new StockInsuffisantException(article.getLibelle(), quantiteNecessaire, article.getStock());
        }
    }

    /**
     * Décrémente le stock d'un article. Doit être appelée dans une transaction.
     * L'optimistic locking (@Version) est géré automatiquement par JPA/Hibernate.
     */
    @Transactional
    public void decrementerStock(Article article, int quantite) {
        article.setStock(article.getStock() - quantite);
        // Pas besoin de save explicite si l'article est managé par JPA dans la transaction
    }

    /**
     * Restaure le stock lors d'une annulation.
     */
    @Transactional
    public void restaurerStock(Article article, int quantite) {
        article.setStock(article.getStock() + quantite);
    }
}