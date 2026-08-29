package com.commande.gestion.controller;

import com.commande.gestion.service.VerificationEmailService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/email")
public class VerificationEmailController {
    private final VerificationEmailService verificationEmailService;

    public VerificationEmailController(VerificationEmailService verificationEmailService) {
        this.verificationEmailService = verificationEmailService;
    }

    @PostMapping("/resend-verification")
    public ResponseEntity<?> resendVerification(@RequestParam String email) {
        try {
            verificationEmailService.resendCode(email);
            return ResponseEntity.ok(Map.of("status", "success", "message", "Code renvoyé"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("status", "error", "message", e.getMessage()));
        }
    }

    @PostMapping("/verify-email")
    public ResponseEntity<?> verifyEmail(@RequestParam String email, @RequestParam String code) {
        try {
            verificationEmailService.verifyCode(email, code);
            return ResponseEntity.ok(Map.of("status", "success", "message", "Email vérifié"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("status", "error", "message", e.getMessage()));
        }
    }
}
