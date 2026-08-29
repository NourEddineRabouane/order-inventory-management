package com.commande.gestion.repository;

import com.commande.gestion.admin.dto.ClientEvolutionProjection;
import com.commande.gestion.entity.Client;
import com.commande.gestion.entity.enums.StatusUtilisateur;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface ClientRepository extends JpaRepository<Client, Long>, JpaSpecificationExecutor<Client> {

    // ---------- AMDIN ---------
    /**
     * Compte les clients créés dans une période donnée.
     */
    @Query("SELECT COUNT(c) FROM Client c WHERE c.dateCreation BETWEEN :debut AND :fin")
    long countByDateCreationBetween(
            @Param("debut") LocalDateTime debut,
            @Param("fin") LocalDateTime fin
    );

    /**
     * Évolution des nouveaux clients par jour (portable JPQL).
     * Reconstruire la date côté Service avec annee/mois/jour.
     */
    @Query("""
    SELECT EXTRACT(YEAR FROM c.dateCreation) as annee,
           EXTRACT(MONTH FROM c.dateCreation) as mois,
           EXTRACT(DAY FROM c.dateCreation) as jour,
           COUNT(c) as total
    FROM Client c
    WHERE c.dateCreation BETWEEN :debut AND :fin
    GROUP BY EXTRACT(YEAR FROM c.dateCreation),
             EXTRACT(MONTH FROM c.dateCreation),
             EXTRACT(DAY FROM c.dateCreation)
    ORDER BY annee, mois, jour
""")
    List<ClientEvolutionProjection> getClientEvolution(
            @Param("debut") LocalDateTime debut,
            @Param("fin") LocalDateTime fin
    );

    @Modifying
    @Transactional
    @Query("""
    UPDATE Utilisateur u 
    SET u.status = :status 
    WHERE u.id = (SELECT c.utilisateur.id FROM Client c WHERE c.id = :id)
""")
    int changeStatus(@Param("id") Long id, @Param("status") StatusUtilisateur status);    // ---------------------------------

    Optional<Client> findByUtilisateurId(Long utilisateurId);

    Optional<Client> findByUtilisateurEmail( String email);


    Page<Client> findByUtilisateurStatus(StatusUtilisateur status, String search, Pageable pageable);

    long countByUtilisateurStatus(StatusUtilisateur status);
}
