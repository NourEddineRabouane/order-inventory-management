package com.commande.gestion.dto.commande;

import com.commande.gestion.entity.enums.StatusCommande;

public interface StatutCountView {
    StatusCommande getStatus();
    Long getTotal();
}
