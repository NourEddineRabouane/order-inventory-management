package com.commande.gestion.entity;

import com.commande.gestion.entity.enums.AnnuleePar;
import com.commande.gestion.entity.enums.StatusCommande;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "commande")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Commande {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    // reference pour faciliter la traçabilité
    @Column(name = "reference", nullable = false, unique = true, updatable = false)
    private String reference;

    @ManyToOne
    @JoinColumn(name = "client_id", nullable = false)
    @JsonIgnore
    private Client client;

    @Column(name = "date_creation", updatable = false)
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime dateCreation;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusCommande status;

    @Column(name = "montant_total", nullable = false)
    private Double montantTotal;

    @Column(name = "date_annulation", nullable = true)
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime dateAnnulation;

    @Column(name = "annulee_par" , nullable = true)
    @Enumerated(EnumType.STRING)
    private AnnuleePar annuleePar;

    @Column(name = "motif_annulation")
    private String motifAnnulation;

    @OneToMany(mappedBy = "commande", cascade = CascadeType.ALL)
    private List<LigneCommande> lignesCommande = new ArrayList<>();

    @Column(nullable = false)
    private boolean stockDeduit = false;

    // NOUVEAU : date de validation, utile pour stats et traçabilité
    private LocalDateTime dateValidation;

    @PrePersist
    protected void onCreate() {
        dateCreation = LocalDateTime.now();
    }

    @JsonIgnore
    public boolean peutEtreSupprimee() {
        if (status != StatusCommande.ANNULEE || dateAnnulation == null) {
            return false;
        }

        return dateAnnulation.plusHours(24).isBefore(LocalDateTime.now());
    }
}
