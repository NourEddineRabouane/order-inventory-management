package com.commande.gestion.dto.client;

import lombok.Builder;

@Builder
public record ProfileResponseDto(
        String nom,
        String prenom,
        String email,
        String nomSociete,
        String ville,
        String adresse,
        String telephone,
        String dateCreation
) {
}
