package com.commande.gestion.service;

import com.commande.gestion.dto.client.ClientRequestDto;
import com.commande.gestion.dto.client.ClientUpdateDto;
import com.commande.gestion.entity.*;
import com.commande.gestion.entity.enums.Role;
import com.commande.gestion.entity.enums.StatusUtilisateur;
import com.commande.gestion.exception.BusinessException;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UtilisateurService {

    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public Utilisateur createClientAccount(ClientRequestDto request) {
        if (utilisateurRepository.existsByEmail(request.getEmail())) {
            throw new BusinessException("Cet email est déjà utilisé");
        }

        //  Créer l'utilisateur (auth)
        Utilisateur user = Utilisateur.builder()
                .nom(request.getNom())
                .prenom(request.getPrenom())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.CLIENT)
                .status(StatusUtilisateur.ACTIF)
                .emailVerifiee(false)
                .build();

        //  Créer le client
        Client client = Client.builder()
                .utilisateur(user)
                .nomSociete(request.getNomSociete())
                .telephone(request.getTelephone())
                .ville(request.getVille())
                .adresse(request.getAdresse())
                .build();

        user.setClient(client); // cascade.ALL sauvegarde aussi le client

        return utilisateurRepository.save(user);
    }

    public Utilisateur getUtilisateur(String email) {
        return utilisateurRepository.findByEmail(email).orElseThrow(
                () -> new ResourceNotFoundException("Cet utilisateur n'est pas disponible!")
        );
    }

    public Utilisateur getUtilisateur(Long id) { return utilisateurRepository.findClientById(id).orElseThrow(
            () -> new ResourceNotFoundException("Cet utilisateur n'est pas disponible!")
    );
    }
    public Utilisateur save(Utilisateur utilisateur) {
        return utilisateurRepository.save(utilisateur);
    }

    @Transactional
    public Utilisateur updateClientAccount(Long userId, ClientUpdateDto dto) {
        // Chercher l'utilisateur + son client
        Utilisateur user = utilisateurRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur non trouvé"));

        if (user.getClient() == null) {
            throw new BusinessException("Cet utilisateur n'est pas un client");
        }

        // Si email changé → vérifier qu'il n'est pas déjà pris
        if (dto.getEmail() != null && !dto.getEmail().equals(user.getEmail())) {
            if (utilisateurRepository.existsByEmail(dto.getEmail())) {
                throw new BusinessException("Cet email est déjà utilisé");
            }
            user.setEmail(dto.getEmail());
        }

        // Mettre à jour les champs Utilisateur
        if (dto.getNom() != null) user.setNom(dto.getNom());
        if (dto.getPrenom() != null) user.setPrenom(dto.getPrenom());
        if (dto.getPassword() != null && !dto.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(dto.getPassword()));
        }
        if (dto.getStatus() != null) user.setStatus(dto.getStatus());

        // Mettre à jour les champs Client
        Client client = user.getClient();
        if (dto.getNomSociete() != null) client.setNomSociete(dto.getNomSociete());
        if (dto.getTelephone() != null) client.setTelephone(dto.getTelephone());
        if (dto.getVille() != null) client.setVille(dto.getVille());
        if (dto.getAdresse() != null) client.setAdresse(dto.getAdresse());

        // Sauvegarder (cascade met à jour aussi le client)
        return utilisateurRepository.save(user);
    }
}