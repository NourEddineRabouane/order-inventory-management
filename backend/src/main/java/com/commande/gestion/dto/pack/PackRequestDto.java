package com.commande.gestion.dto.pack;

public record PackRequestDto(
        int quantity,
        double prix,
        String status
) {
}
