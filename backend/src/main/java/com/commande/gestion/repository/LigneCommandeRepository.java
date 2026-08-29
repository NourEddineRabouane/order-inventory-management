package com.commande.gestion.repository;

import com.commande.gestion.admin.dto.request.TopArticleAdminView;
import com.commande.gestion.admin.dto.response.StockAlertView;
import com.commande.gestion.dto.commande.LigneCommandeView;
import com.commande.gestion.dto.commande.TopArticleView;
import com.commande.gestion.entity.LigneCommande;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface LigneCommandeRepository extends JpaRepository<LigneCommande, Long> {

    // --- --- --- ADMIN
    /**
     * Top articles les plus commandés (tous clients confondus).
     * Somme la quantité de packs. Pour obtenir les unités physiques,
     * remplacer SUM(lc.quantite) par SUM(lc.quantite * lc.pack.quantity).
     */
    @Query("""
    SELECT lc.article.id as articleId,
           lc.article.libelle as libelle,
           CONCAT(lc.article.volume.value, lc.article.volume.unitee, ' ', lc.article.packaging.libelle) as conditionnement,
           SUM(lc.quantite) as quantiteTotale
    FROM LigneCommande lc
    JOIN lc.commande c
    WHERE c.status = 'VALIDEE'
      AND c.dateCreation BETWEEN :debut AND :fin
    GROUP BY lc.article.id, 
             lc.article.libelle, 
             lc.article.volume.value, 
             lc.article.volume.unitee, 
             lc.article.packaging.libelle
    ORDER BY SUM(lc.quantite) DESC
""")
    List<TopArticleAdminView> getTopArticlesAdmin(
            @Param("debut") LocalDateTime debut,
            @Param("fin") LocalDateTime fin,
            Pageable pageable
    );

    /**
     * Articles en alerte de stock pour le dashboard (limité).
     * Projection légère pour éviter de charger les entités complètes.
     */
    @Query("""
    SELECT a.id as articleId,
           a.libelle as libelle,
           a.stock as stock,
           a.stockAlerte as stockAlerte
    FROM Article a
    WHERE a.stock <= a.stockAlerte
    ORDER BY a.stock ASC
""")
    List<StockAlertView> findStockAlerts(Pageable pageable);


    // --- --- --- CLIENT
    List<LigneCommande> findByCommandeId(Long commandeId);

    List<LigneCommande> findByArticleId(Long articleId);

    @Query("""
    select lc.commande.id as commandeId, lc.id as id, lc.quantite as quantite,
           lc.prixUnitaire as prixUnitaire,
           a.libelle as articleLibelle,
           p.quantity as packQuantite, p.prix as packPrix,
           v.value as volumeValue, v.unitee as volumeUnitee,
           pkg.libelle as packagingLibelle
    from LigneCommande lc
    join lc.article a
    join lc.pack p
    left join a.volume v
    left join a.packaging pkg
    where lc.commande.id in :commandeIds
""")
    List<LigneCommandeView> findByCommandeIdIn(@Param("commandeIds") List<Long> commandeIds);

    @Query("""
        select concat(a.libelle, ' ', p.libelle, ' ', v.value, v.unitee) as libelle, sum(lc.quantite) as quantiteTotale
        from LigneCommande lc
        join lc.article a
        join lc.article.packaging p
        join lc.article.volume v
        where lc.commande.client.utilisateur.email = :email
        group by a.libelle, p.libelle, v.value, v.unitee
        order by sum(lc.quantite) desc
        limit 3
    """)
    List<TopArticleView> getTopArticles(@Param("email") String email, Pageable pageable);


    // Une seule requête : lignes + pack + article, pas de N+1
    @Query("""
        select lc from LigneCommande lc
        join fetch lc.pack p
        join fetch lc.article a
        where lc.commande.id = :commandeId
    """)
    List<LigneCommande> findLignesAvecPackEtArticle(@Param("commandeId") Long commandeId);


}

