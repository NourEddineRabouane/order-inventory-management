package com.commande.gestion.mapper;

import com.commande.gestion.dto.client.OneClientResponseDto;
import com.commande.gestion.entity.Client;

import java.time.LocalDateTime;
import java.util.Optional;

public class ClientMapper {

    public static OneClientResponseDto  clientToOneResponseDto( Client client){
        return new OneClientResponseDto(
            client.getId(),
            client.getUtilisateur().getNom(),
            client.getUtilisateur().getPrenom(),
            client.getUtilisateur().getEmail(),
            client.getUtilisateur().getRole().name(),
            client.getUtilisateur().getStatus().name(),
            Optional.ofNullable(client.getUtilisateur().getDateCreation())
                    .map(LocalDateTime::toString)
                    .orElse(null),
            Optional.ofNullable(client.getUtilisateur().getDerniereConnexion())
                    .map(LocalDateTime::toString)
                    .orElse(null),
            client.getUtilisateur().getEmailVerifiee(),
            client.getNomSociete(),
            client.getTelephone(),
            client.getVille(),
            client.getAdresse()
        );
    }
}
