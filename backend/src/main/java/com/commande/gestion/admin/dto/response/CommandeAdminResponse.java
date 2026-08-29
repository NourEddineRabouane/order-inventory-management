package com.commande.gestion.admin.dto.response;


import com.commande.gestion.entity.enums.StatusCommande;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record CommandeAdminResponse(
        Long id,
        String reference,
        String clientNomSociete,
        String clientNomComplet,
        LocalDateTime dateCreation,
        StatusCommande status,
        BigDecimal montantTotal,
        Integer nombreLignes
) {}