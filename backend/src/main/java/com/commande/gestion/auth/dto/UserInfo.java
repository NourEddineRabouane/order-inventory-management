package com.commande.gestion.auth.dto;

import com.commande.gestion.entity.enums.Role;

public record UserInfo(Long id, String email, String nom, String prenom, Role role) {}
