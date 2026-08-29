package com.commande.gestion.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "ligne_commande")
@Builder
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LigneCommande {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JsonIgnore
    @JoinColumn(name = "commande_id", nullable = false)
    private Commande commande;

    @ManyToOne
    @JoinColumn(name = "article_id", nullable = false)
    private Article article;

    @ManyToOne
    @JoinColumn(name="pack_id", nullable = false)
    private Pack pack;

    @Column(name = "prix_unitaire", nullable = false)
    private Double prixUnitaire;

    @Column(nullable = false)
    private Integer quantite;

    public Article getArticleEffectif(){
        if (this.pack != null){
            return this.pack.getArticle();
        }
        return this.article;
    }

    /**
     * Calcule le sous-total de la ligne.
     */
    public java.math.BigDecimal getSousTotal() {
        return java.math.BigDecimal.valueOf(prixUnitaire).multiply(java.math.BigDecimal.valueOf(quantite));
    }

    /**
     * Retourne la quantité réelle d'unités (quantite * pack.quantity).
     */
    public int getQuantiteUnites() {
        if (this.pack != null && this.pack.getQuantity() != null) {
            return this.quantite * this.pack.getQuantity();
        }
        return this.quantite;
    }
}
