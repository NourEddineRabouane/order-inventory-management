package com.commande.gestion.auth;

import com.commande.gestion.auth.dto.AuthResult;
import com.commande.gestion.auth.dto.UserInfo;
import com.commande.gestion.dto.auth.LoginRequest;
import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.service.UtilisateurService;
import com.commande.gestion.service.VerificationEmailService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.util.Arrays;
import java.util.Map;

// AuthController.java - Authentication endpoints
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final JwtTokenProvider tokenProvider;
    private final UtilisateurService utilisateurService;
    private final VerificationEmailService verificationEmailService;
    private final AuthService authService;


    @PostMapping("/login")
    public ResponseEntity<?> login(
            @Valid @RequestBody LoginRequest request, HttpServletResponse response) {

        AuthResult result = authService.authenticate(request);

        return switch (result.status()) {
            case SUCCESS -> buildSuccessResponse(result);
            case INVALID_CREDENTIALS -> buildError(HttpStatus.UNAUTHORIZED, result.message());
            case USER_NOT_FOUND -> buildError(HttpStatus.NOT_FOUND, result.message());
            case EMAIL_NOT_VERIFIED -> buildError(HttpStatus.FORBIDDEN, result.message(), result.status().name());
            case ACCOUNT_LOCKED -> buildError(HttpStatus.LOCKED, result.message());
            case VALIDATION_ERROR -> buildError(HttpStatus.BAD_REQUEST, result.message());
        };
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletResponse response){
        SecurityContextHolder.clearContext();

        ResponseCookie deleteCookie = ResponseCookie.from("token", "")
                .maxAge(0)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .sameSite("Strict")
                .build();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, deleteCookie.toString())
                .body(Map.of(
                        "status", "success",
                        "message", "Déconnexion réussie"
                ));
    }

    @PostMapping("/verify-email")
    public ResponseEntity<?> verifyEmail(@RequestParam String email, @RequestParam String code) {
        try {
            // 1. Vérifie le code (lance RuntimeException si faux/expiré)
            verificationEmailService.verifyCode(email, code);

            // 2. Génère le token JWT et connecte l'utilisateur
            AuthResult result = authService.verifyEmailAndLogin(email);

            return buildSuccessResponse(result);

        } catch (RuntimeException e) {
            return buildError(HttpStatus.BAD_REQUEST, e.getMessage());
        }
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

    @GetMapping("/me")
    public ResponseEntity<?> me(HttpServletRequest request){
        String token = null;
        if (request.getCookies() != null){
            for ( Cookie cookie : request.getCookies()){
                if ("token".equals(cookie.getName()))
                    token = cookie.getValue();
            }
        }

        // Cookie d'effacement (maxAge = 0)
        ResponseCookie deleteCookie = ResponseCookie.from("token", "")
                .maxAge(0)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .sameSite("Strict")
                .build();

        // 1. Si aucun token n'est présent
        if (token == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .header(HttpHeaders.SET_COOKIE, deleteCookie.toString())
                    .body(Map.of("message", "Vous n'etes pas autorise de faire ca!"));
        }

        Utilisateur user = utilisateurService.getUtilisateur(tokenProvider.getUsernameFromToken(token));

        return ResponseEntity.ok(
                new UserInfo(
                user.getId(),
                user.getEmail(),
                user.getNom(),
                user.getPrenom(),
                user.getRole()
        ));
    }
    // ─── Helpers ───
    private ResponseEntity<?> buildSuccessResponse(AuthResult result) {
        ResponseCookie cookie = ResponseCookie.from("token", result.token())
                .maxAge(Duration.ofMinutes(15))
                .httpOnly(true)
                .secure(true)
                .path("/")
                .sameSite("Strict")
                .build();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(Map.of(
                        "status", "success",
                        "user", result.user(),
                        "message", result.message()
                ));
    }

    private ResponseEntity<?> buildError(HttpStatus status, String message) {
        return ResponseEntity.status(status).body(Map.of("status", "error", "message", message));
    }

    private ResponseEntity<?> buildError(HttpStatus status, String message, String customStatus) {
        return ResponseEntity.status(status).body(Map.of("status", customStatus, "message", message));
    }
}
