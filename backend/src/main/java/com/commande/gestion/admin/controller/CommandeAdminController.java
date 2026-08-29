package com.commande.gestion.admin.controller;

import com.commande.gestion.admin.dto.request.CommandeFilterRequest;
import com.commande.gestion.admin.dto.response.CommandeAdminResponse;
import com.commande.gestion.admin.dto.response.CommandeDetailResponse;
import com.commande.gestion.admin.dto.response.CommandeStatsResponse;
import com.commande.gestion.admin.dto.response.HistoriqueStatutResponse;
import com.commande.gestion.admin.service.CommandeAdminService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/commandes")
@PreAuthorize("hasRole('ADMIN')")
public class CommandeAdminController {

    private final CommandeAdminService commandeAdminService;

    public CommandeAdminController(CommandeAdminService commandeAdminService) {
        this.commandeAdminService = commandeAdminService;
    }

    @GetMapping
    public ResponseEntity<Page<CommandeAdminResponse>> listerCommandes(
            @Valid CommandeFilterRequest filter,
            @PageableDefault(size = 20, sort = "dateCreation", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<CommandeAdminResponse> result = commandeAdminService.listerCommandes(filter, pageable);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CommandeDetailResponse> getCommandeDetail(@PathVariable Long id) {
        CommandeDetailResponse detail = commandeAdminService.getCommandeDetail(id);
        return ResponseEntity.ok(detail);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCommande(@PathVariable Long id) {
        commandeAdminService.deleteCommande(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/stats")
    public ResponseEntity<CommandeStatsResponse> getStats() {
        CommandeStatsResponse stats = commandeAdminService.getStats();
        return ResponseEntity.ok(stats);
    }

    @PatchMapping("/{id}/validate")
    public ResponseEntity<?> validateCommande(@PathVariable Long id) {
        commandeAdminService.validateCommande(id);
        return ResponseEntity.ok(Map.of("message", "La commande a été validée avec succès."));
    }

    @PatchMapping("/{id}/cancel")
    public ResponseEntity<?> cancelCommande(@PathVariable Long id, @RequestBody Map<String, String> motifMap) {
        String motif = motifMap.getOrDefault("motif", "Annulation administrative.");
        commandeAdminService.cancelCommande(id, motif);
        return ResponseEntity.ok(Map.of("message", "La commande a été annulée avec succès."));
    }

    // Historique
    @GetMapping("/{id}/historique")
    public ResponseEntity<List<HistoriqueStatutResponse>> getHistorique(@PathVariable Long id) {
        List<HistoriqueStatutResponse> historique = commandeAdminService.getHistoriqueCommande(id);
        return ResponseEntity.ok(historique);
    }
}