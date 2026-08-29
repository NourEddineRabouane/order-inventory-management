package com.commande.gestion.entity;

import com.commande.gestion.entity.enums.StatusArticle;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "article")
@Getter
@Setter
public class Article {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // reference pour faciliter la tracabilite
    @Column(name = "reference", nullable = false, unique = true)
    private String reference;

    @ManyToOne
    @JoinColumn(name = "categorie_id", nullable = true)
    private Categorie categorie;

    @ManyToOne
    @JoinColumn(name = "packaging_id", nullable = true)
    private Packaging packaging;

    @ManyToOne
    @JoinColumn(name = "volume_id", nullable = true)
    private Volume volume;

    @Column(nullable = false)
    private String libelle;

    @Column(nullable = false)
    private Double prix;

    @Column(nullable = false)
    private Integer stock;

    @Column(name = "stock_alerte", nullable = false)
    private Integer stockAlerte;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusArticle status;

    @Column(name = "date_creation", updatable = false)
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime dateCreation;

    @OneToMany(mappedBy = "article", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<LigneCommande> lignesCommande;

//    Packs
    @OneToMany(
            mappedBy = "article",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<Pack> packs = new ArrayList<>();


    //
    @Version
    @Column(name = "version")
    private Long version;


//    Images
    @OneToMany(
            mappedBy = "article",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<Image> images = new ArrayList<>();

    // Tracer le stock
    @Column(name = "alerte_stock_active", nullable = false)
    private boolean alerteStockActive = false;

    public void addImage(Image image) {
        images.add(image);
        image.setArticle(this);
    }

    public void removeImage(Image image) {
        images.remove(image);
        image.setArticle(null);
    }

    @PrePersist
    protected void onCreate() {
        dateCreation = LocalDateTime.now();
    }
}