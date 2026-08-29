package com.commande.gestion.admin.dto.response;

import com.commande.gestion.entity.enums.StatusCommande;
import java.time.LocalDateTime;

public record HistoriqueStatutResponse(
        Long id,
        StatusCommande ancienStatut,
        StatusCommande nouveauStatut,
        LocalDateTime dateTransition,
        String effectuePar,
        String motif
) {}