package com.commande.gestion.dto;

import java.util.List;

public record CreateCommandeRequest(List<LigneRequest> lignes) {
    public  record LigneRequest(Long packId, Integer quantite){

    }
}
