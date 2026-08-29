package com.commande.gestion.auth.dto;

public record AuthResult(
        AuthStatus status,
        String token,
        String message,
        UserInfo user
) {
}
