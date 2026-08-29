package com.commande.gestion.admin.dto.response;

import java.math.BigDecimal;

public record LigneCommandeResponse(
        Long id,
        String articleLibelle,
        String articleCategorie,
        String packDescription,      // ex: "Pack de 24"
        Integer packQuantity,        // unités par pack
        Integer quantite,            // nombre de packs/commandes
        Integer quantiteUnitesTotal, // quantite * packQuantity
        BigDecimal prixUnitaire,     // snapshot historique
        BigDecimal sousTotal
) {}