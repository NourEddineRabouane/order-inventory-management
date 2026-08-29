package com.commande.gestion.admin.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChangerStatusCommandeRequest(
        @NotBlank @Size(max = 500) String commentaire
) {}