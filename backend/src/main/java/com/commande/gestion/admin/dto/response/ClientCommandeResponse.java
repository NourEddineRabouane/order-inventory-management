package com.commande.gestion.admin.dto.response;

public record ClientCommandeResponse(
        Long id,
        String nom,
        String prenom,
        String email,
        String nomSociete,
        String telephone,
        String ville,
        String adresse
) {}