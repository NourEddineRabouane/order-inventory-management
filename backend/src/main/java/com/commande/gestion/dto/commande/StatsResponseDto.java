package com.commande.gestion.dto.commande;

import com.commande.gestion.entity.enums.StatusCommande;

import java.util.List;

public record StatsResponseDto(
        Globales globales,
        List<RepartitionStatut> repartitionParStatut,
        List<TopArticle> topArticles
) {
    // Pour les "stats cards" en haut de page
    public record Globales(
            Long totalCommandes,
            Double montantTotal,
            Double panierMoyen
    ) {}

    // Pour un chart en camembert/barres (commandes par statut)
    public record RepartitionStatut(
            StatusCommande status,
            Long total
    ) {}

    // Pour un chart "top 5 articles commandés"
    public record TopArticle(
            String libelle,
            Long quantiteTotale
    ) {}
}