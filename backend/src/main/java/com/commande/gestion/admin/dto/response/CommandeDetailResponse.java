package com.commande.gestion.admin.dto.response;

import com.commande.gestion.entity.enums.StatusCommande;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record CommandeDetailResponse(
        Long id,
        String reference,
        LocalDateTime dateCreation,
        LocalDateTime dateValidation,
        StatusCommande status,
        BigDecimal montantTotal,
        BigDecimal montantCalcule,   // Vérification backend : Σ(prixUnitaire × quantite)
        boolean stockDeduit,
        ClientCommandeResponse client,
        List<LigneCommandeResponse> lignes,
        String motif,
        String annuleePar,
        LocalDateTime dateAnnulation
) {}