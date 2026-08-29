package com.commande.gestion.service;

import com.commande.gestion.auth.TemplateEmailService;
import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.entity.VerificationEmail;
import com.commande.gestion.exception.BusinessException;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.repository.VerificationEmailRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class VerificationEmailService {

    private final VerificationEmailRepository repository;
    private final UtilisateurService utilisateurService;
    private final TemplateEmailService emailService;

    private static final int CODE_EXPIRY_MINUTES = 15;
    private static final int MAX_RESENDS = 3;
    private static final int RESEND_COOLDOWN_SECONDS = 60;
    private static final int MAX_WRONG_ATTEMPTS = 5;

    @Transactional
    public void initiateVerification(Utilisateur user) {
        VerificationEmail verif = repository.findByUtilisateur(user)
                .orElse(VerificationEmail.builder()
                        .utilisateur(user)
                        .build());

        verif.setCode(generateCode());
        verif.setExpiresAt(LocalDateTime.now().plusMinutes(CODE_EXPIRY_MINUTES));
        verif.setResendCount(0);
        verif.setWrongAttemptCount(0);
        verif.setLastSentAt(LocalDateTime.now());
        verif.setVerifiedAt(null);

        repository.save(verif);
        sendEmail(user, verif.getCode());
    }

    @Transactional
    public void resendCode(String email) {
        Utilisateur user = utilisateurService.getUtilisateur(email);

        VerificationEmail verif = repository.findByUtilisateur(user)
                .orElseThrow(() -> new ResourceNotFoundException("Aucune vérification en cours"));

        if (verif.getVerifiedAt() != null) {
            throw new RuntimeException("Email déjà vérifié");
        }

        if (verif.getLastSentAt() != null) {
            Duration sinceLastSend = Duration.between(verif.getLastSentAt(), LocalDateTime.now());
            if (sinceLastSend.getSeconds() < RESEND_COOLDOWN_SECONDS) {
                long wait = RESEND_COOLDOWN_SECONDS - sinceLastSend.getSeconds();
                throw new RuntimeException("Veuillez attendre " + wait + " secondes");
            }
        }

        if (verif.getResendCount() >= MAX_RESENDS) {
            if (verif.getExpiresAt().isAfter(LocalDateTime.now())) {
                throw new RuntimeException("Trop de renvois. Attendez l'expiration du code actuel.");
            }
            verif.setResendCount(0);
            verif.setWrongAttemptCount(0);
        }

        verif.setCode(generateCode());
        verif.setExpiresAt(LocalDateTime.now().plusMinutes(CODE_EXPIRY_MINUTES));
        verif.setResendCount(verif.getResendCount() + 1);
        verif.setLastSentAt(LocalDateTime.now());

        repository.save(verif);
        sendEmail(user, verif.getCode());
    }

    @Transactional
    public void verifyCode(String email, String code) {
        Utilisateur user = utilisateurService.getUtilisateur(email);

        VerificationEmail verif = repository.findByUtilisateur(user)
                .orElseThrow(() -> new ResourceNotFoundException("Aucune vérification en cours"));

        if (verif.getVerifiedAt() != null) {
            throw new BusinessException("Email déjà vérifié");
        }

        if (verif.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new BusinessException("Code expiré. Demandez un nouveau code.");
        }

        if (verif.getWrongAttemptCount() >= MAX_WRONG_ATTEMPTS) {
            throw new BusinessException("Trop de tentatives. Demandez un nouveau code.");
        }

        if (!verif.getCode().equals(code)) {
            verif.setWrongAttemptCount(verif.getWrongAttemptCount() + 1);
            repository.save(verif);

            int remaining = MAX_WRONG_ATTEMPTS - verif.getWrongAttemptCount();
            throw new BusinessException("Code invalide. Il vous reste " + remaining + " tentative(s).");
        }

        // ✅ Succès
        verif.setVerifiedAt(LocalDateTime.now());
        verif.setCode(null);
        repository.save(verif);

        user.setEmailVerifiee(true);
        utilisateurService.save(user); // ← CORRIGÉ : save() et non createUtilisateur()
    }

    private String generateCode() {
        return String.format("%06d", 100000 + new SecureRandom().nextInt(900000));
    }

    private void sendEmail(Utilisateur user, String code) {
        emailService.sendTemplateEmail(
                user.getEmail(),
                "Vérification d'email",
                Map.of("email", user.getEmail(), "code", code)
        );
    }
}