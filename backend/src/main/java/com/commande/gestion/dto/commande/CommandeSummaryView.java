package com.commande.gestion.dto.commande;

import com.commande.gestion.entity.enums.StatusCommande;

import java.time.LocalDateTime;

public interface CommandeSummaryView {
    Long getId();
    String getReference();
    LocalDateTime getDateCreation();
    StatusCommande getStatus();
    Double getTotal();
}
