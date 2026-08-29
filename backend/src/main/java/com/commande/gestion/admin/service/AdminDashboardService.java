package com.commande.gestion.admin.service;


import com.commande.gestion.admin.dto.ClientEvolutionProjection;
import com.commande.gestion.admin.dto.TopClientView;
import com.commande.gestion.admin.dto.request.ArticleByCategoryView;
import com.commande.gestion.admin.dto.request.ClientEvolutionDto;
import com.commande.gestion.admin.dto.request.TopArticleAdminView;
import com.commande.gestion.admin.dto.response.AdminDashboardStatsResponse;
import com.commande.gestion.admin.dto.response.StockAlertView;
import com.commande.gestion.entity.enums.StatusArticle;
import com.commande.gestion.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminDashboardService {

    private final ClientRepository clientRepository;
    private final ArticleRepository articleRepository;
    private final PackRepository packRepository;
    private final LigneCommandeRepository ligneCommandeRepository;
    private final CommandeRepository commandeRepository;

    // ============================================================
    // 1. STATS PRINCIPALES — GET /api/admin/dashboard/stats
    // ============================================================

    public AdminDashboardStatsResponse getStats(LocalDate dateDebut, LocalDate dateFin) {
        // Période pour "nouveaux clients" (mois courant par défaut si non fourni)
        LocalDateTime debutPeriode = (dateDebut != null)
                ? dateDebut.atStartOfDay()
                : LocalDate.now().withDayOfMonth(1).atStartOfDay();
        LocalDateTime finPeriode = (dateFin != null)
                ? dateFin.atTime(LocalTime.MAX)
                : LocalDate.now().atTime(LocalTime.MAX);

        // --- Clients ---
        long totalClients = clientRepository.count();
        long nouveauxClients = clientRepository.countByDateCreationBetween(debutPeriode, finPeriode);

        // --- Articles ---
        long totalArticles = articleRepository.count();
        // Adapter StatusArticle.ACTIF selon votre enum réel
        long articlesActifs = articleRepository.countByStatus(StatusArticle.DISPONIBLE);
        long articlesStockAlerte = articleRepository.countArticlesStockAlerte();
        long unitesEnStock = articleRepository.sumUnitesEnStock();

        // --- Packs ---
        // Si StatusPack existe : packsDisponibles = packRepository.countByStatus(StatusPack.ACTIF);
        // Sinon : comptage global
        long packsDisponibles = packRepository.count();

        // --- Valeur commerciale ---
        Double valeurStockDouble = articleRepository.sumValeurCommercialeStock();
        // --- Chaifre d'affaire des commandes valide
        Double caValidee = commandeRepository.sumChiffreAffaireCommandeValidee();

        BigDecimal valeurCommercialeStock = BigDecimal.valueOf(valeurStockDouble != null ? valeurStockDouble : 0.0)
                .setScale(2, RoundingMode.HALF_UP);
        BigDecimal chaiffreAffaireValidee = BigDecimal.valueOf( caValidee != null ?
                caValidee : 0.0
                ).setScale(2 , RoundingMode.HALF_UP);

        return new AdminDashboardStatsResponse(
                totalClients,
                nouveauxClients,
                totalArticles,
                articlesActifs,
                articlesStockAlerte,
                unitesEnStock,
                packsDisponibles,
                valeurCommercialeStock,
                chaiffreAffaireValidee
        );
    }

    // ============================================================
    // 2. ÉVOLUTION CLIENTS — GET /api/admin/dashboard/clients-evolution
    // ============================================================

    public List<ClientEvolutionDto> getClientEvolution(LocalDate dateDebut, LocalDate dateFin, String granularite) {
        LocalDateTime debut = dateDebut.atStartOfDay();
        LocalDateTime fin = dateFin.atTime(LocalTime.MAX);

        // JPQL portable : DAY uniquement. MONTH nécessite une requête différente.
        // Pour cette implémentation, on groupe par jour.
        // TODO: implémenter MONTH en groupant par YEAR/MONTH sans DAY si nécessaire.
        List<ClientEvolutionProjection> projections = clientRepository.getClientEvolution(debut, fin);

        return projections.stream()
                .map(p -> new ClientEvolutionDto(
                        LocalDate.of(p.getAnnee(), p.getMois(), p.getJour()),
                        p.getTotal()
                ))
                .toList();
    }

    // ============================================================
    // 3. RÉPARTITION PAR CATÉGORIE — GET /api/admin/dashboard/articles-by-category
    // ============================================================

    public List<ArticleByCategoryView> getArticlesByCategory() {
        return articleRepository.countArticlesByCategory();
    }

    // ============================================================
    // 4. TOP ARTICLES — GET /api/admin/dashboard/top-articles
    // ============================================================

    public List<TopArticleAdminView> getTopArticles(LocalDate dateDebut, LocalDate dateFin, int limit) {
        LocalDateTime debut = dateDebut.atStartOfDay();
        LocalDateTime fin = dateFin.atTime(LocalTime.MAX);
        Pageable pageable = PageRequest.of(0, limit);
        return ligneCommandeRepository.getTopArticlesAdmin(debut, fin, pageable);
    }

    // ============================================================
    // 5. ALERTES STOCK — GET /api/admin/dashboard/stock-alerts
    // ============================================================

    public List<StockAlertView> getStockAlerts(int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return ligneCommandeRepository.findStockAlerts(pageable);
    }

    // ============================================================
    // 6. TOP CLIENTS — GET /api/admin/dashboard/top-clients
    // ============================================================

    public List<TopClientView> getTopClients(LocalDate dateDebut, LocalDate dateFin, int limit) {
        LocalDateTime debut = dateDebut.atStartOfDay();
        LocalDateTime fin = dateFin.atTime(LocalTime.MAX);
        Pageable pageable = PageRequest.of(0, limit);
        return commandeRepository.getTopClients(debut, fin, pageable, limit);
    }
}