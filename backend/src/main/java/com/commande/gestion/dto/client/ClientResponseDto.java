package com.commande.gestion.dto.client;

public record ClientResponseDto(
        Long id,
        String nom,
        String prenom,
        String email,
        String entreprise,
        String adress,
        String ville,
        String telephone,
        String status
){

}
