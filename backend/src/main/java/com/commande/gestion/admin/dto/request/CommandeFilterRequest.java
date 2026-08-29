package com.commande.gestion.admin.dto.request;


import com.commande.gestion.entity.enums.StatusCommande;
import jakarta.validation.constraints.Email;
import java.time.LocalDate;

public record CommandeFilterRequest(
        StatusCommande status,
        Long clientId,
        String nomSociete,
        @Email String emailClient,
        LocalDate dateDebut,
        LocalDate dateFin,
        String commandeReference
) {}