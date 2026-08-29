package com.commande.gestion.auth;

import com.commande.gestion.auth.dto.AuthResult;
import com.commande.gestion.auth.dto.AuthStatus;
import com.commande.gestion.auth.dto.UserInfo;
import com.commande.gestion.dto.auth.LoginRequest;
import com.commande.gestion.entity.enums.StatusUtilisateur;
import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.service.UtilisateurService;
import com.commande.gestion.service.VerificationEmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UtilisateurService utilisateurService;
    private final PasswordEncoder passwordEncoder;
    private final VerificationEmailService verificationEmailService;
    private final JwtTokenProvider tokenProvider;


    public AuthResult authenticate(LoginRequest request) {
        // Chercher l'utilisateur
        Utilisateur user = utilisateurService.getUtilisateur( request.getEmail());

        if ( user == null ) {
            return new AuthResult(
                    AuthStatus.USER_NOT_FOUND,
                    null,
                    "Aucun compte associé à cet email",
                    null
            );
        }
//        System.out.print(user.getEmail());

        // Vérifier le mot de passe
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return new AuthResult(
                    AuthStatus.INVALID_CREDENTIALS,
                    null,
                    "Email ou mot de passe incorrect",
                    null
            );
        }

        // Vérifier le statut
        if (user.getStatus() == StatusUtilisateur.INACTIF) {
            return new AuthResult(
                    AuthStatus.ACCOUNT_LOCKED,
                    null,
                    "Votre compte est désactivé. Contactez l'administrateur.",
                    null
            );
        }

        // Vérifier si l'email est confirmé (si tu as ce système)

        // Email is not verified
        if (!user.getEmailVerifiee()) {
            // Envoie un nouveau code et crée/reset la ligne VerificationEmail
            verificationEmailService.initiateVerification(user);

            return new AuthResult(
                    AuthStatus.EMAIL_NOT_VERIFIED,
                    null,
                    "Vous devez valider votre adresse email.",
                    null
            );
        }

            // 5. Tout est OK → générer le token
        UserDetails ud = User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .roles(user.getRole().name())
                .build();

        String token = tokenProvider.generateToken(ud);

        // Update user last login date
        user.setDerniereConnexion(LocalDateTime.now());
        utilisateurService.save(user);

        return new AuthResult(
                AuthStatus.SUCCESS,
                token,
                "Authentification réussie",
                new UserInfo(
                        user.getId(),
                        user.getEmail(),
                        user.getNom(),
                        user.getPrenom(),
                        user.getRole()
                )
        );
    }

    /**
     * Appelé après saisie correcte du code de vérification.
     * Génère le token JWT et connecte l'utilisateur.
     */
    public AuthResult verifyEmailAndLogin(String email) {
        Utilisateur user = utilisateurService.getUtilisateur(email);

        // Double-vérification (sécurité)
        if (!user.getEmailVerifiee()) {
            throw new RuntimeException("Email non vérifié");
        }

        UserDetails ud = User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .roles(user.getRole().name())
                .build();

        String token = tokenProvider.generateToken(ud);

        return new AuthResult(
                AuthStatus.SUCCESS,
                token,
                "Email vérifié avec succès",
                new UserInfo(
                        user.getId(),
                        user.getEmail(),
                        user.getNom(),
                        user.getPrenom(),
                        user.getRole()
                )
        );
    }
}
