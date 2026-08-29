package com.commande.gestion.entity;


import com.commande.gestion.entity.enums.NotificationPriorite;
import com.commande.gestion.entity.enums.NotificationType;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(
        name = "notification",
        indexes = {
                // pour un "combien de non-lues" instantané côté front (badge du bell)
                @Index(name = "idx_notification_destinataire_lue", columnList = "destinataire_id, lue"),
                @Index(name = "idx_notification_date_creation", columnList = "date_creation")
        }
)
@Builder
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    //
    @ManyToOne
    @JoinColumn(name = "destinataire_id", nullable = false)
    @JsonIgnore
    private Utilisateur destinataire;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NotificationType type;

    @Column(nullable = false)
    private String titre;

    @Column(nullable = false, length = 1000)
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private NotificationPriorite priorite = NotificationPriorite.INFO;

    // --- État de lecture ---
    @Column(nullable = false)
    @Builder.Default
    private boolean lue = false;

    @Column(name = "date_lecture")
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime dateLecture;

    @Column(name = "date_creation", updatable = false)
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime dateCreation;

    @PrePersist
    protected void onCreate() {
        dateCreation = LocalDateTime.now();
    }

    @JsonIgnore
    public void marquerCommeLue() {
        this.lue = true;
        this.dateLecture = LocalDateTime.now();
    }
}