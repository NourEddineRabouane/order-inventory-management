package com.commande.gestion.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;


import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "verification_email",
        uniqueConstraints = @UniqueConstraint(
                columnNames = "utilisateur_id",
                name = "uk_verif_user"
        )
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VerificationEmail {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // OneToOne car un utilisateur = une seule ligne
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "utilisateur_id", nullable = false, unique = true)
    private Utilisateur utilisateur;

    @Column(name = "code", length = 10)
    private String code;

    @Column(name = "expires_at")
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime expiresAt;

    // Nombre de renvois demandés pour le code ACTUEL
    @Column(name = "resend_count")
    @Builder.Default
    private Integer resendCount = 0;

    // Nombre de tentatives de saisie échouées
    @Column(name = "wrong_attempt_count")
    @Builder.Default
    private Integer wrongAttemptCount = 0;

    // Dernier envoi (pour le cooldown anti-spam)
    @Column(name = "last_sent_at")
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime lastSentAt;

    // Quand l'email a été vérifié (null = pas encore)
    @Column(name = "verified_at")
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime verifiedAt;

    @Column(name = "created_at", updatable = false)
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
//@Entity
//@Table(name = "verification_email")
//@AllArgsConstructor
//@NoArgsConstructor
//@Builder
//@Getter
//@Setter
//public class VerificationEmail {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    @ManyToOne
//    @JoinColumn(name = "utilisateur_id", nullable = false)
//    private Utilisateur utilisateur;
//
//    private String code;
//
//    private LocalDateTime expidie;
//
//    private Integer renvoyer_attempt;
//
//}
