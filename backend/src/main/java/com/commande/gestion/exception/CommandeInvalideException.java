package com.commande.gestion.exception;

public class CommandeInvalideException extends RuntimeException {
    public CommandeInvalideException(String message) {
        super(message);
    }
}
