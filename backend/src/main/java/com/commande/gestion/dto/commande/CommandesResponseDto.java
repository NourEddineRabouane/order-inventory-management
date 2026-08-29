package com.commande.gestion.dto.commande;

import com.commande.gestion.entity.enums.StatusCommande;

import java.util.List;

public record CommandesResponseDto(
        List<Ligne> lignes,
        Long id,
        String reference,
        String dateCreation,
        StatusCommande status,
        Double total
) {
    public record Ligne(
            Long id,
            Integer quantite,
            Double prixTotal,
            Article article,
            Pack pack
    ){
        public record Article( String libelle ,String format){

        }
        public record Pack( Integer quantite, Double prix){

        }
    };
}
