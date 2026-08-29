package com.commande.gestion.exception;

public class StockInsuffisantException extends RuntimeException {
    public StockInsuffisantException(String articleLibelle, int demande, int stock) {
        super(String.format("Stock insuffisant pour '%s' : demandé %d unités, disponible %d", articleLibelle, demande, stock));
    }
}