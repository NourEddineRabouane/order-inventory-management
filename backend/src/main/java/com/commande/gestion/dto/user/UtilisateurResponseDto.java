package com.commande.gestion.dto.user;

import com.commande.gestion.entity.enums.Role;
import com.commande.gestion.entity.enums.StatusUtilisateur;
import lombok.*;

@Builder
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class UtilisateurResponseDto {
    private Long id;

    private String email;

    private String nom;

    private String prenom;

    private Role role;

    private StatusUtilisateur status;

}
