package com.commande.gestion.dto.article;

import com.commande.gestion.entity.enums.StatusArticle;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ArticleRequest {

    private Long categorieId;

    private String reference;

    private Long packagingId;

    private Long volumeId;

    private String libelle;

    private Double prix;

    private Integer stock;

    private Integer stockAlerte;

    private StatusArticle status;
}
