package com.commande.gestion.admin.controller;


import com.commande.gestion.dto.user.UtilisateurRequestDto;
import com.commande.gestion.entity.enums.Role;
import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.service.UtilisateurService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/utilisateur")
public class UtilisateurController {
    @Autowired
    private UtilisateurService utilisateurService;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/create")
    public ResponseEntity<?> create( @Valid  @RequestBody UtilisateurRequestDto request ){
//
    Utilisateur utilisateur = utilisateurService.save(
                Utilisateur.builder()
                        .email(request.getEmail())
                        .password(passwordEncoder.encode(request.getPassword()))
                        .nom(request.getNom())
                        .prenom(request.getPrenom())
                        .role(
                                request.getRole().equals("ADMIN") ? Role.ADMIN : Role.CLIENT
                        ).build()
        );

    return ResponseEntity.ok(
            utilisateur
    );
    }
}
