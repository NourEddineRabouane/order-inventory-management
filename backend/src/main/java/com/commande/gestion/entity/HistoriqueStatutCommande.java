package com.commande.gestion.entity;

import com.commande.gestion.entity.enums.StatusCommande;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "historique_statut_commande")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HistoriqueStatutCommande {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "commande_id", nullable = false)
    private Commande commande;

    @Enumerated(EnumType.STRING)
    @Column(name = "ancien_statut")
    private StatusCommande ancienStatut;

    @Enumerated(EnumType.STRING)
    @Column(name = "nouveau_statut", nullable = false)
    private StatusCommande nouveauStatut;

    @Column(name = "date_transition", nullable = false)
    private LocalDateTime dateTransition;

    @Column(name = "effectue_par")
    private String effectuePar;

    @Column(name = "motif")
    private String motif;

    @PrePersist
    protected void onCreate() {
        this.dateTransition = LocalDateTime.now();
    }
}