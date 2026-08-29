package com.commande.gestion.admin.controller;

import com.commande.gestion.dto.client.ClientRequestDto;
import com.commande.gestion.dto.client.ClientResponseDto;
import com.commande.gestion.dto.client.ClientUpdateDto;
import com.commande.gestion.entity.Client;
import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.mapper.ClientMapper;
import com.commande.gestion.service.ClientService;
import com.commande.gestion.service.UtilisateurService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/client")
@RequiredArgsConstructor
//@PreAuthorize("hasRole('ADMIN')")
public class ClientController {

    private final UtilisateurService utilisateurService;
    private final ClientService clientService;

    @PostMapping
    public ResponseEntity<?> createClient(@Valid @RequestBody ClientRequestDto request) {
        try {
            // Create the user + client
            Utilisateur user = utilisateurService.createClientAccount(request);

            return ResponseEntity.ok(Map.of(
                    "status", "success",
                    "message", "Compte client créé. Un email de vérification a été envoyé à " + user.getEmail(),
                    "userId", user.getId()
            ));

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "status", "error",
                    "message", e.getMessage()
            ));
        }
    }

    @GetMapping
    public ResponseEntity<?> getClients(
            @RequestParam(name = "status", defaultValue = "all") String status,
            @RequestParam(name = "search", defaultValue = "") String search,
            @RequestParam(name = "page", defaultValue = "1") Integer page,
            @RequestParam(name = "size", defaultValue = "6") Integer size
    ) {
        // page from frontend is 1-based; Spring's Pageable is 0-based
        Pageable pageable =  PageRequest.of(Math.max(page - 1, 0), size);

        Page<ClientResponseDto> result = clientService.getClients(status, search, pageable);

        return ResponseEntity.ok(Map.of(
                "clients", result.getContent(),
                "currentPage", page,
                "totalPages", result.getTotalPages(),
                "totalElements", result.getTotalElements(),
                "activeCount", clientService.countByStatus("ACTIF"),
                "inactiveCount", clientService.countByStatus("INACTIF")
        ));
    }


    @PutMapping("/{id}")
    public ResponseEntity<?> updateClient(
            @PathVariable Long id,
            @Valid @RequestBody ClientUpdateDto dto) {
        try {
            Client client = clientService.updateClientAccount(id, dto);
            return ResponseEntity.ok(Map.of(
                    "status", "success",
                    "message", "Compte client mis à jour",
                    "clientId", client.getId()
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "status", "error", "message", e.getMessage()
            ));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getClilent(
            @PathVariable Long id
    ){
        Client user = clientService.getByClientId( id );

        return ResponseEntity.ok(ClientMapper.clientToOneResponseDto(user));
    }

    @PatchMapping("/{id}/desactivate")
    public void desactivateClient(
            @PathVariable Long id
    ){
        clientService.desactivateClient(id);
    }

    @PatchMapping("/{id}/activate")
    public void activateClient(
            @PathVariable Long id
    ){
        clientService.activateClient(id);
    }
}