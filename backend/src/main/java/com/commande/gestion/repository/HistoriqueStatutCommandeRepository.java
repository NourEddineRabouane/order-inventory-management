package com.commande.gestion.repository;

import com.commande.gestion.entity.HistoriqueStatutCommande;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HistoriqueStatutCommandeRepository extends JpaRepository<HistoriqueStatutCommande, Long> {
    List<HistoriqueStatutCommande> findByCommandeIdOrderByDateTransitionDesc(Long commandeId);
}