package com.commande.gestion.admin.dto.response;

public interface StockAlertView {
    Long getArticleId();
    String getLibelle();
    Integer getStock();
    Integer getStockAlerte();
}
