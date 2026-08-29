package com.commande.gestion.scheduler;

import com.commande.gestion.entity.Article;
import com.commande.gestion.entity.enums.Role;
import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.entity.enums.NotificationPriorite;
import com.commande.gestion.entity.enums.NotificationType;
import com.commande.gestion.repository.ArticleRepository;
import com.commande.gestion.repository.UtilisateurRepository;
import com.commande.gestion.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class StockAlerteScheduler {

    private final ArticleRepository articleRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final NotificationService notificationService;

    // fixedDelay = attend la FIN d'une exécution avant de compter les 20 min
    // suivantes -> pas de chevauchement si un run est anormalement long.
    // (fixedRate compterait depuis le DÉBUT du run précédent, risque de
    // lancer un 2e passage avant que le 1er soit terminé)
    @Scheduled(fixedDelay = 20 * 60 * 1000)
    @Transactional
    public void verifierStocks() {
        List<Article> articles = articleRepository.findArticlesNecessitantMajAlerte();
        if (articles.isEmpty()) return;

        List<Utilisateur> admins = utilisateurRepository.findByRole(Role.ADMIN);
        log.info("Vérification stock : {} article(s) à traiter", articles.size());

        for (Article article : articles) {
            boolean enAlerte = article.getStock() <= article.getStockAlerte();
            article.setAlerteStockActive(enAlerte);
            articleRepository.save(article);

            if (enAlerte) {
                notifierAdmins(article, admins);
            }
            // sinon : on désarme juste le flag, pas de notif "stock rétabli"
            // (à ajouter facilement si vous voulez ce signal aussi)
        }
    }

    private void notifierAdmins(Article article, List<Utilisateur> admins) {
        NotificationPriorite priorite = article.getStock() <= 0
                ? NotificationPriorite.URGENT
                : NotificationPriorite.IMPORTANT;

        String message = article.getStock() <= 0
                ? "Stock épuisé pour '" + article.getLibelle() + "'."
                : "Stock faible pour '" + article.getLibelle() + "' : "
                  + article.getStock() + " unité(s) restante(s) (seuil : "
                  + article.getStockAlerte() + ").";

        for (Utilisateur admin : admins) {
            notificationService.notifier(
                    admin, NotificationType.STOCK_FAIBLE, "Stock faible", message, priorite);
        }
    }
}