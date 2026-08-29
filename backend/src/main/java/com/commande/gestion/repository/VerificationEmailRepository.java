package com.commande.gestion.repository;

import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.entity.VerificationEmail;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface VerificationEmailRepository extends JpaRepository<VerificationEmail, Long> {
    Optional<VerificationEmail> findByUtilisateurId( Long utilisateurId);
    Optional<VerificationEmail> findByUtilisateur(Utilisateur utilisateur);
    Optional<VerificationEmail> findByUtilisateurEmail(String email);

}
