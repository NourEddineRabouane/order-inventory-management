package com.commande.gestion.dto.article;

import com.commande.gestion.entity.enums.StatusArticle;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class ArticleResponse {
    private Long id;

    private  String reference;

    private String libelle;

    private String categorie;

    private String packaging;

    private String volume;

    private Double prix;

    private Integer stock;

    private Integer stockAlerte;

    private StatusArticle status;
}
