package com.commande.gestion.admin.controller;

import com.commande.gestion.admin.dto.TopClientView;
import com.commande.gestion.admin.dto.request.ArticleByCategoryView;
import com.commande.gestion.admin.dto.request.ClientEvolutionDto;
import com.commande.gestion.admin.dto.request.TopArticleAdminView;
import com.commande.gestion.admin.dto.response.AdminDashboardStatsResponse;
import com.commande.gestion.admin.dto.response.StockAlertView;
import com.commande.gestion.admin.service.AdminDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminDashboardController {

    private final AdminDashboardService dashboardService;

    /**
     * GET /api/admin/dashboard/stats
     * 8 KPIs globaux.
     */
    @GetMapping("/stats")
    public ResponseEntity<AdminDashboardStatsResponse> getStats(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateDebut,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFin) {

        return ResponseEntity.ok(dashboardService.getStats(dateDebut, dateFin));
    }

    /**
     * GET /api/admin/dashboard/clients-evolution
     * Graphique linéaire : nouveaux clients par jour.
     */
    @GetMapping("/clients-evolution")
    public ResponseEntity<List<ClientEvolutionDto>> getClientEvolution(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateDebut,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFin,
            @RequestParam(defaultValue = "DAY") String granularite) {

        return ResponseEntity.ok(dashboardService.getClientEvolution(dateDebut, dateFin, granularite));
    }

    /**
     * GET /api/admin/dashboard/articles-by-category
     * Donut Chart : répartition du catalogue.
     */
    @GetMapping("/articles-by-category")
    public ResponseEntity<List<ArticleByCategoryView>> getArticlesByCategory() {
        return ResponseEntity.ok(dashboardService.getArticlesByCategory());
    }

    /**
     * GET /api/admin/dashboard/top-articles
     * Top N des articles les plus commandés (période + limite).
     */
    @GetMapping("/top-articles")
    public ResponseEntity<List<TopArticleAdminView>> getTopArticles(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateDebut,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFin,
            @RequestParam(defaultValue = "5") int limit) {

        return ResponseEntity.ok(dashboardService.getTopArticles(dateDebut, dateFin, limit));
    }

    /**
     * GET /api/admin/dashboard/stock-alerts
     * Liste des articles en alerte stock (limitée).
     */
    @GetMapping("/stock-alerts")
    public ResponseEntity<List<StockAlertView>> getStockAlerts(
            @RequestParam(defaultValue = "5") int limit) {

        return ResponseEntity.ok(dashboardService.getStockAlerts(limit));
    }

    /**
     * GET /api/admin/dashboard/top-clients
     * Classement clients par CA (optionnel mais utile pour un dashboard B2B).
     */
    @GetMapping("/top-clients")
    public ResponseEntity<List<TopClientView>> getTopClients(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateDebut,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFin,
            @RequestParam(defaultValue = "5") int limit) {

        return ResponseEntity.ok(dashboardService.getTopClients(dateDebut, dateFin, limit));
    }
}