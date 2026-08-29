package com.commande.gestion.repository;

import com.commande.gestion.entity.Notification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    // Liste paginée, la plus récente en premier — pour le dropdown/page notifications
    Page<Notification> findByDestinataireIdOrderByDateCreationDesc(Long destinataireId, Pageable pageable);

    // Count pour le badge du bell — index déjà en place sur (destinataire_id, lue)
    long countByDestinataireIdAndLueFalse(Long destinataireId);

    // Les non-lues seules, ex: pour un panneau "notifications récentes"
    List<Notification> findByDestinataireIdAndLueFalseOrderByDateCreationDesc(Long destinataireId);

    // "Tout marquer comme lu" en une seule requête, pas une boucle d'entités
    @Modifying
    @Transactional
    @Query("""
        update Notification n
        set n.lue = true, n.dateLecture = CURRENT_TIMESTAMP
        where n.destinataire.id = :destinataireId and n.lue = false
    """)
    int marquerToutesCommeLues(@Param("destinataireId") Long destinataireId);
}