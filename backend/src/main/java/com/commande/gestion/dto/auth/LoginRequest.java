package com.commande.gestion.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;
import lombok.*;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class LoginRequest {

    @Email

    private String email;

    @Size( min = 8, max = 255)
    private String password;
}
