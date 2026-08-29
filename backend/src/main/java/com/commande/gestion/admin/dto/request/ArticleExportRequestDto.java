package com.commande.gestion.admin.dto.request;


import com.commande.gestion.entity.enums.StatusArticle;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class ArticleExportRequestDto {

    // Filters
    private Long categorieId;
    private StatusArticle status;
    private Boolean lowStockOnly;
    private String search;

    // Customization Options
    private List<String> selectedColumns = List.of(
            "id", "reference", "libelle", "categorie",
            "packaging", "volume", "prix", "stock", "stockAlerte", "status", "dateCreation"
    );
    private char delimiter = ';'; // Default to semicolon for French Excel
    private boolean includeHeader = true;
}