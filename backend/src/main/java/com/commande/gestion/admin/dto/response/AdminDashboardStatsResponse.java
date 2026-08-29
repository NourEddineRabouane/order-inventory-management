package com.commande.gestion.admin.dto.response;

import java.math.BigDecimal;

public record AdminDashboardStatsResponse(
        long totalClients,
        long nouveauxClients,
        long totalArticles,
        long articlesActifs,
        long articlesStockAlerte,
        long unitesEnStock,
        long packsDisponibles,
        BigDecimal valeurCommercialeStock,
        BigDecimal chaiffreAffaireValidee
) {}
