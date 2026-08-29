package com.commande.gestion.admin.dto.response;

import java.math.BigDecimal;

/**
 * DTO de réponse pour les statistiques du dashboard administrateur.
 * Tous les montants utilisent BigDecimal pour garantir la précision décimale.
 */
public record CommandeStatsResponse(
        long totalCommandes,
        long commandesEnAttente,
        long commandesValidees,
        long commandesAnnulees,
        BigDecimal montantTotalValide,
        BigDecimal panierMoyen,
        long commandesAujourdHui,
        BigDecimal tauxAnnulation
) {}