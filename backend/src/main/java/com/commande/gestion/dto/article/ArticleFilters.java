package com.commande.gestion.dto.article;

public record ArticleFilters(
            String reference,
            Double prix,
            Integer stock,
            Long volumeId,
            String status,
            Long categorieId,
            Long packagingId
) {
}
