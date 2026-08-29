package com.commande.gestion.dto.error;

import lombok.Builder;
import lombok.Getter;

@Builder
@Getter
public class ApiErrorResponse {
    private String status;
    private String error;
    private String message;
    private String path;
}
