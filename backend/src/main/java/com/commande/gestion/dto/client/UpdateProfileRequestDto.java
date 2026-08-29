package com.commande.gestion.dto.client;





public record UpdateProfileRequestDto (

     String nom,
     String prenom,
     String telephone,
     String nomSociete,
     String ville,
     String adresse
){
}