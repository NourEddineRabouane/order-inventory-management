package com.commande.gestion.entity;

import com.commande.gestion.entity.enums.Role;
import com.commande.gestion.entity.enums.StatusUtilisateur;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;


@Entity
@Table(name = "utilisateur")
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Utilisateur implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    @Column(nullable = false)
    private String prenom;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusUtilisateur status;

    @Column(name = "date_creation", updatable = false)
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime dateCreation;

    @Column(name = "derniere_connexion")
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime derniereConnexion;

    @Column(name = "derniere_modification")
    @JsonFormat(pattern = "dd/MM/yyyy HH:mm")
    private LocalDateTime derniereModification;

    @Column(name = "email_verifiee")
    private Boolean emailVerifiee;

    @JsonIgnore
    @OneToOne(mappedBy = "utilisateur", cascade = CascadeType.ALL)
    private Client client;

    @JsonIgnore
    @OneToOne(mappedBy = "utilisateur", cascade = CascadeType.ALL, orphanRemoval = true)
    private VerificationEmail verificationEmail;

    @PrePersist
    protected void onCreate() {
        // Les valeurs par defaut
        dateCreation = LocalDateTime.now();

        emailVerifiee = false;

        if ( status == null ) {
            status = StatusUtilisateur.ACTIF;
        }


    }

    //    Pour le truc UserDetails

    @JsonIgnore
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    @JsonIgnore
    @Override
    public String getUsername() {
        return this.email;
    }

}
