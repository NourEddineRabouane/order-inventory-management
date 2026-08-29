package com.commande.gestion.dto.client;

import com.commande.gestion.entity.enums.StatusUtilisateur;
import jakarta.validation.constraints.Email;
import lombok.Data;

@Data
public class ClientUpdateDto {
    // Champs Utilisateur (tous optionnels sauf id)
    private String nom;
    private String prenom;
    @Email
    private String email;
    private String password;      // null = ne pas changer
    private StatusUtilisateur status;

    // Champs Client
    private String nomSociete;
    private String telephone;
    private String ville;
    private String adresse;
}