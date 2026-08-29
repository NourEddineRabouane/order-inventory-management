package com.commande.gestion.dto.client;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ClientRequestDto {
    // Champs Utilisateur
    @NotBlank private String nom;
    @NotBlank private String prenom;
    @Email @NotBlank private String email;
    @NotBlank private String password;

    // Champs Client
    private String nomSociete;
    private String telephone;
    private String ville;
    private String adresse;
}
