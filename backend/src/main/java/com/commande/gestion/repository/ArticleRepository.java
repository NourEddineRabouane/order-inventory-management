package com.commande.gestion.repository;

import com.commande.gestion.admin.dto.request.ArticleByCategoryView;
import com.commande.gestion.entity.Article;
import com.commande.gestion.entity.enums.StatusArticle;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.Optional;

@Repository
public interface ArticleRepository extends JpaRepository<Article, Long>, JpaSpecificationExecutor<Article> {


    // ---------------------------------- ADMIN -------------
    /**
     * Articles dont le stock est inférieur ou égal au seuil d'alerte.
     */
    @Query("SELECT COUNT(a) FROM Article a WHERE a.stock <= a.stockAlerte")
    long countArticlesStockAlerte();

    /**
     * Somme totale des unités en stock (tous articles confondus).
     */
    @Query("SELECT COALESCE(SUM(a.stock), 0) FROM Article a")
    long sumUnitesEnStock();

    /**
     * Valeur commerciale estimée du stock : SUM(stock * prix).
     * Retourne Double si Article.prix est Double ; converti en BigDecimal côté Service.
     */
    @Query("SELECT COALESCE(SUM(a.stock * a.prix), 0.0) FROM Article a")
    Double sumValeurCommercialeStock();


    /**
     * Répartition du catalogue par catégorie (pour Donut Chart).
     */
    @Query("SELECT a.categorie.libelle as categorie, COUNT(a) as total FROM Article a GROUP BY a.categorie.libelle")
    List<ArticleByCategoryView> countArticlesByCategory();


    // Sérialise les appels concurrents de validation/annulation
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select a from Article a where a.id = :id")
    Optional<Article> findByIdForUpdate(@Param("id") Long id);

    @Query("""
        select a from Article a
        where (a.stock <= a.stockAlerte and a.alerteStockActive = false)
           or (a.stock > a.stockAlerte and a.alerteStockActive = true)
    """)
    List<Article> findArticlesNecessitantMajAlerte();

    // ----------------------------------------------

    List<Article> findByCategorieId(Long categorieId);

    List<Article> findByPackagingId(Long packagingId);

    List<Article> findByVolumeId(Long volumeId);

    List<Article> findByStatus(StatusArticle status);

    List<Article> findByStockLessThan(Integer stock);

    List<Article> findByStockLessThanEqual(Integer stockAlerte);

    List<Article> findByLibelleContainingIgnoreCase(String libelle);

    Page<Article> findByCategorieId(Long categorieId, Pageable pageable);

    Page<Article> findByStatus(StatusArticle status, Pageable pageable);

    long countByStatus(StatusArticle status);

    boolean existsByLibelle(String libelle);
}
