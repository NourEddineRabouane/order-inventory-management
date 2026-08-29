package com.commande.gestion.dto.client;

public record OneClientResponseDto(

    Long id,
    String nom,
    String prenom,
    String email,
    String role,
    String status,
    String dateCreation,
    String DerniereConnextion,
    Boolean emailVerifiee,
    // Client
    String nomSociete,
    String telephone,
    String ville,
    String adresse
) {

}
