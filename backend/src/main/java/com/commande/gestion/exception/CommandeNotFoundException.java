package com.commande.gestion.exception;

public class CommandeNotFoundException extends RuntimeException {
    public CommandeNotFoundException(Long commandeId) {
        super("Commande non trouvée : " + commandeId);
    }
}
