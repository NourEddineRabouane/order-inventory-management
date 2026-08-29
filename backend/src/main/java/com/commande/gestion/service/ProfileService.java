package com.commande.gestion.service;

import com.commande.gestion.dto.client.ProfileResponseDto;
import com.commande.gestion.dto.client.UpdateProfileRequestDto;
import com.commande.gestion.entity.Client;
import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.repository.ClientRepository;
import com.commande.gestion.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final ClientRepository clientRepository;
    private final UtilisateurRepository utilisateurRepository;


    public ProfileResponseDto getProfile(String email){
        Client client = clientRepository.findByUtilisateurEmail(email).orElseGet(() -> null);

        if (client == null){
            throw new ResourceNotFoundException("L'utilisateur avec cette email: " + email +" n'est pas present.");
        }

        Utilisateur user = client.getUtilisateur();

        return ProfileResponseDto.builder()
                .nom(user.getNom())
                .prenom(user.getPrenom())
                .email(user.getEmail())
                .nomSociete(client.getNomSociete())
                .ville(client.getVille())
                .adresse(client.getAdresse())
                .telephone(client.getTelephone())
                .dateCreation(client.getDateCreation().toString())
                .build();
    }

    public void updateClientProfile(UpdateProfileRequestDto request, String email){
        Client client = clientRepository.findByUtilisateurEmail(email).orElseGet(() -> null);

        if (client == null){
            throw new ResourceNotFoundException("L'utilisateur avec cette email: " + email +" n'est pas present.");
        }

        Utilisateur user = client.getUtilisateur();

        if (request.nom() != null)
            user.setNom(request.nom());
        if (request.prenom() != null)
            user.setPrenom(request.prenom());
        if (request.telephone() != null)
            client.setTelephone(request.telephone());
        if (request.nomSociete() != null)
            client.setNomSociete(request.nomSociete());
        if (request.ville() != null)
            client.setVille(request.ville());
        if (request.adresse() != null)
            client.setAdresse(request.adresse());

        user.setDerniereModification(LocalDateTime.now());

        utilisateurRepository.save(user);
        clientRepository.save(client);
    }

}
