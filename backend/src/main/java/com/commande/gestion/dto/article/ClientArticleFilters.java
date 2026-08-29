package com.commande.gestion.dto.article;

public record ClientArticleFilters(
        String search,
        Long categorieId,
        Long volumeId,
        Long packagingId
) {
}
