package com.commande.gestion.dto.auth;

import lombok.*;

@Builder
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class EmailResponseDto {
    private String email;

    private Boolean email_verifiee;
}
