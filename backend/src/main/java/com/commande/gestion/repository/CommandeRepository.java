package com.commande.gestion.repository;

import com.commande.gestion.admin.dto.TopClientView;
import com.commande.gestion.dto.commande.CommandeSummaryView;
import com.commande.gestion.dto.commande.StatsGlobalesView;
import com.commande.gestion.dto.commande.StatutCountView;
import com.commande.gestion.entity.enums.AnnuleePar;
import com.commande.gestion.entity.Commande;
import com.commande.gestion.entity.enums.StatusCommande;
import jakarta.persistence.LockModeType;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface CommandeRepository extends JpaRepository<Commande, Long> , JpaSpecificationExecutor<Commande> {
    // ---------------- |ADMINT --------------------
    /**
     * Chargement optimisé pour la liste admin : fetch du client et de son utilisateur
     * pour éviter N+1 sur les données client.
     */
    @Override
    @EntityGraph(attributePaths = {"client", "client.utilisateur"})
    Page<Commande> findAll(Specification<Commande> spec, Pageable pageable);

    /**
     * Chargement complet pour le détail : fetch de toutes les relations nécessaires.
     * Attention : ne pas utiliser cette méthode pour une liste (risque de cartésien).
     */
    @Query("SELECT c FROM Commande c " +
            "LEFT JOIN FETCH c.client cl " +
            "LEFT JOIN FETCH cl.utilisateur u " +
            "LEFT JOIN FETCH c.lignesCommande lc " +
            "LEFT JOIN FETCH lc.article a " +
            "LEFT JOIN FETCH lc.pack p " +
            "LEFT JOIN FETCH p.article pa " +
            "WHERE c.id = :id")
    Optional<Commande> findByIdWithDetails(@Param("id") Long id);

    // --- Requêtes d'agrégation pour les statistiques (Étape 8) ---

    @Query("SELECT COUNT(c) FROM Commande c WHERE c.status = :status")
    long countByStatus(@Param("status") StatusCommande status);

    @Query("SELECT COALESCE(SUM(c.montantTotal), 0) FROM Commande c WHERE c.status = 'VALIDEE'")
    java.math.BigDecimal sumMontantTotalValidees();

    @Query("SELECT COALESCE(SUM(c.montantTotal), 0) FROM Commande c WHERE c.status = 'VALIDEE' AND c.dateValidation BETWEEN :debut AND :fin")
    java.math.BigDecimal sumChiffreAffairesPeriode(@Param("debut") java.time.LocalDateTime debut, @Param("fin") java.time.LocalDateTime fin);

    /**
     * Calcule le montant moyen (panier moyen) des commandes validées.
     * COALESCE garantit qu'on ne retourne jamais null (0.0 si aucune commande validée).
     */
    @Query("SELECT COALESCE(AVG(c.montantTotal), 0) FROM Commande c WHERE c.status = 'VALIDEE'")
    Double averageMontantValidees();

    /**
     * Compte les commandes créées dans une fenêtre de LocalDateTime [debut, fin].
     * Utilisé pour le calcul "commandes d'aujourd'hui".
     */
    @Query("SELECT COUNT(c) FROM Commande c WHERE c.dateCreation >= :debut AND c.dateCreation <= :fin")
    long countByDateCreationBetween(
            @Param("debut") java.time.LocalDateTime debut,
            @Param("fin") java.time.LocalDateTime fin
    );

    // Sérialise les appels concurrents de validation/annulation sur CETTE commande
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select c from Commande c where c.id = :id")
    Optional<Commande> findByIdForUpdate(@Param("id") Long id);

    /**
     * Cancel
     */
    @Modifying
    @Transactional
    @Query("""
    UPDATE Commande c
    SET c.status = :status,
        c.dateAnnulation = :date,
        c.motifAnnulation = :motif,
        c.annuleePar = :par
    WHERE c.id = :id
""")
    int cancelCommandeParAdmin(
            @Param("status") StatusCommande status,
            @Param("id") Long id,
            @Param("motif") String motif,
            @Param("date") LocalDateTime date,
            @Param("par") AnnuleePar par
    );




    // ------------ ADMIN 2th

    /**
     * Classement des clients par chiffre d'affaires (commandes VALIDEE uniquement).
     */
    @Query("""
    SELECT c.client.id as clientId,
           c.client.nomSociete as nomSociete,
           SUM(c.montantTotal) as montantTotal,
           COUNT(c) as nombreCommandes,
           c.client.utilisateur.nom as nom,
           c.client.utilisateur.prenom as prenom
    FROM Commande c
    WHERE c.status = 'VALIDEE'
      AND c.dateCreation BETWEEN :debut AND :fin
    GROUP BY c.client.id, c.client.nomSociete, c.client.utilisateur.nom, c.client.utilisateur.prenom
    ORDER BY SUM(c.montantTotal) DESC
    limit :l
""")
    List<TopClientView> getTopClients(
            @Param("debut") LocalDateTime debut,
            @Param("fin") LocalDateTime fin,
            Pageable pageable,
            int l
    );

    /*
     * Valeur commercial des commandes valides
     *
     */
    @Query(value = "SELECT COALESCE(SUM(montant_total), 0.0) FROM commande WHERE status = 'VALIDEE' AND stock_deduit = 1", nativeQuery = true)
    Double sumChiffreAffaireCommandeValidee();



    // --------------- CLIENT ---------------
    // Les commande d'un client
    @Query("""
    select c.id as id, c.reference as reference, c.dateCreation as dateCreation,
           c.status as status, c.montantTotal as total
    from Commande c
    where c.client.utilisateur.email = :email
      and (:reference is null or c.reference like concat('%', :reference, '%'))
      and (:status is null or c.status = :status)
    order by c.dateCreation desc
""")
    Page<CommandeSummaryView> findSummaryByClientEmail(
            @Param("email") String email,
            @Param("reference") String reference,
            @Param("status") StatusCommande status,
            Pageable pageable);

    // Les statistique des commande d'un client
    @Query("""
    select count(c) as totalCommandes,
           coalesce(sum(case when c.status = 'VALIDEE' then c.montantTotal else 0 end), 0) as montantTotal,
           coalesce(avg(case when c.status = 'VALIDEE' then c.montantTotal end), 0) as panierMoyen
    from Commande c
    where c.client.utilisateur.email = :email
""")
    StatsGlobalesView getStatsGlobales(@Param("email") String email);

    // La repartition des commandes par statut
    @Query("""
        select c.status as status, count(c) as total
        from Commande c
        where c.client.utilisateur.email = :email
        group by c.status
    """)
    List<StatutCountView> getRepartitionParStatut(@Param("email") String email);

}

//List<Commande> findByClientId(Long clientId);
//
//List<Commande> findByStatus(StatusCommande status);
//
//List<Commande> findByDateCreationBetween(LocalDateTime debut, LocalDateTime fin);
//
//Page<Commande> findByClientId(Long clientId, Pageable pageable);
//
//Page<Commande> findByClientUtilisateurEmail(String email, Pageable pageable);
//
//long countByStatus(StatusCommande status);

