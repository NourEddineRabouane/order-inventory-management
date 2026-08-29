package com.commande.gestion.auth.dto;

public enum AuthStatus {
    SUCCESS,
    INVALID_CREDENTIALS,
    EMAIL_NOT_VERIFIED,
    USER_NOT_FOUND,
    VALIDATION_ERROR,
    ACCOUNT_LOCKED
}
