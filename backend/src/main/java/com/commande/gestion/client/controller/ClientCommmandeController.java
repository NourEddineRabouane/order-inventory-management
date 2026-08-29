package com.commande.gestion.client.controller;

import com.commande.gestion.admin.dto.response.HistoriqueStatutResponse;
import com.commande.gestion.dto.CreateCommandeRequest;
import com.commande.gestion.dto.commande.CommandesResponseDto;
import com.commande.gestion.entity.Commande;
import com.commande.gestion.service.CommandeService;
import com.commande.gestion.service.CurrentUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/client")
@RequiredArgsConstructor
public class ClientCommmandeController {

    private final CommandeService commandeService;
    private final CurrentUserService currentUserService;

    @PostMapping("/commandes")
    public ResponseEntity<Commande> creer(@RequestBody CreateCommandeRequest request) {
        Commande commande = commandeService.creerCommande(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(commande);
    }

    @GetMapping("/commandes")
    public ResponseEntity<?> mesCommandes(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "TOUTES") String status,
            @RequestParam(defaultValue = "") String search
    ) {
        Page<CommandesResponseDto> res = commandeService.getCommandesDuClient(
                status, search, currentUserService.getUsername(), PageRequest.of(Math.max(0, page - 1), size)
        );

        return ResponseEntity.ok(
                Map.of(
                        "content", res.getContent(),
                        "page", page,
                        "totalPages", res.getTotalPages()
                )
        );
    }

    @PatchMapping("/commandes/{id}/cancel")
    public ResponseEntity<?> annulerMaCommande(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String motif = body.getOrDefault("motif", "Annulation initiée par le client.");
        commandeService.annulerCommandeParClient(id, motif);
        return ResponseEntity.ok(Map.of("message", "Votre commande a été annulée."));
    }

    @GetMapping("/commandes/stats")
    public ResponseEntity<?> getStats() {
        return ResponseEntity.ok(commandeService.getStats(currentUserService.getUsername()));
    }

    // Historique
    @GetMapping("/commandes/{id}/historique")
    public ResponseEntity<List<HistoriqueStatutResponse>> getHistorique(@PathVariable Long id) {
        List<HistoriqueStatutResponse> historique = commandeService.getHistoriqueCommande(id);
        return ResponseEntity.ok(historique);
    }

    // Invoice
    @GetMapping(value = "/commandes/{id}/facture", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<byte[]> facture(@PathVariable Long id) {
        byte[] pdfBytes = commandeService.genererFacturePdf(id);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);

        // "attachment" force le téléchargement du fichier par le navigateur
        // "inline" demanderait au navigateur de l'afficher dans un onglet si possible
        headers.setContentDispositionFormData("attachment", "Facture_Commande_" + id + ".pdf");

        // Désactiver le cache pour les fichiers sensibles
        headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");

        return ResponseEntity.ok()
                .headers(headers)
                .body(pdfBytes);
    }
}