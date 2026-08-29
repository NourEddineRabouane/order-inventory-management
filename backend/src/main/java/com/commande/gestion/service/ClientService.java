package com.commande.gestion.service;

import com.commande.gestion.dto.client.ClientResponseDto;
import com.commande.gestion.dto.client.ClientUpdateDto;
import com.commande.gestion.entity.Client;
import com.commande.gestion.entity.enums.StatusUtilisateur;
import com.commande.gestion.exception.BusinessException;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.repository.ClientRepository;
import com.commande.gestion.repository.UtilisateurRepository;
import com.commande.gestion.specification.ClientSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ClientService {

    private final ClientRepository clientRepository;
    private final UtilisateurRepository utilisateurRepository;

    // Get all clients
    public Page<ClientResponseDto> getClients(String filter,String search, Pageable pageable) {


        Specification<Client> spec = ClientSpecification.getClientsByFilters(
                filter.toUpperCase().equals("ACTIF") ?
                        StatusUtilisateur.ACTIF :
                        filter.toUpperCase().equals("INACTIF")? StatusUtilisateur.INACTIF : null,
                search
        );

        Page<Client> clients = clientRepository.findAll(spec, pageable);

        return clients.map(this::clientMapToResponse);
    }

    // Count clients by status
    public long countByStatus(String status) {
        if (status.equals("ACTIF"))
            return clientRepository.countByUtilisateurStatus(StatusUtilisateur.ACTIF);
        return clientRepository.countByUtilisateurStatus(StatusUtilisateur.INACTIF);
    }

    // Get the client by Id
    public Client getByClientId(Long clientId) {
        return clientRepository.findById(clientId)
                .orElseThrow(() -> new ResourceNotFoundException("Client non trouvé"));
    }

    // Get user by Email
    public Client getByUserEmail(String email) {
        return clientRepository.findByUtilisateurEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Client non trouvé"));
    }

    // Update client
    public Client update(Client client) {
        return clientRepository.save(client);
    }

    // Update client
    @Transactional
    public Client updateClientAccount(Long clientId, ClientUpdateDto dto) {
        // Seatch for the client by Id
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new ResourceNotFoundException("Client non trouvé"));

        if (client.getUtilisateur() == null) {
            throw new BusinessException("Cet Client n'est pas un utilisateur");
        }

        // Si email changé → vérifier qu'il n'est pas déjà pris
        if (dto.getEmail() != null && !dto.getEmail().equals(client.getUtilisateur().getEmail())) {
            if (utilisateurRepository.existsByEmail(dto.getEmail())) {
                throw new BusinessException("Cet email est déjà utilisé");
            }
//            client.setEmail(dto.getEmail());
        }

        // Mettre à jour les champs Utilisateur
        if (dto.getNom() != null) client.getUtilisateur().setNom(dto.getNom());
        if (dto.getPrenom() != null) client.getUtilisateur().setPrenom(dto.getPrenom());

        if (dto.getStatus() != null) client.getUtilisateur().setStatus(dto.getStatus());

        if (dto.getNomSociete() != null) client.setNomSociete(dto.getNomSociete());
        if (dto.getTelephone() != null) client.setTelephone(dto.getTelephone());
        if (dto.getVille() != null) client.setVille(dto.getVille());
        if (dto.getAdresse() != null) client.setAdresse(dto.getAdresse());

        // Sauvegarder (cascade met à jour aussi le user)
        return clientRepository.save(client);
    }

    // Desactivate && activate
    public void desactivateClient(Long id){
        clientRepository.changeStatus(id, StatusUtilisateur.INACTIF);
    }


    public void activateClient(Long id){
        clientRepository.changeStatus(id, StatusUtilisateur.ACTIF);
    }

    // Map client to ClientResponseDto
    private ClientResponseDto clientMapToResponse(Client client){
        return new ClientResponseDto(
                client.getId(),
                client.getUtilisateur().getNom(),
                client.getUtilisateur().getPrenom(),
                client.getUtilisateur().getEmail(),
                client.getNomSociete(),
                client.getAdresse(),
                client.getVille(),
                client.getTelephone(),
                client.getUtilisateur().getStatus().name()
        );

    }

}