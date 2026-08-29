package com.commande.gestion.handler;

import com.commande.gestion.dto.error.ApiErrorResponse;
import com.commande.gestion.exception.*;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler( ResourceNotFoundException.class)
    public ResponseEntity<ApiErrorResponse> resourceNotFoundException(ResourceNotFoundException exception,
                                                                      HttpServletRequest request){
        ApiErrorResponse res = ApiErrorResponse.builder()
                .status(HttpStatus.NOT_FOUND.name())
                .error("NOT_FOUND")
                .message(exception.getMessage())
                .path(request.getRequestURI())
                .build();

        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(res);
    }

    @ExceptionHandler( BusinessException.class)
    public ResponseEntity<ApiErrorResponse> businessException( BusinessException exception,
                                                               HttpServletRequest request){
        ApiErrorResponse res = ApiErrorResponse.builder()
                .status(HttpStatus.CONFLICT.name())
                .error("BUSINESS_ERROR")
                .message(exception.getMessage())
                .path(request.getRequestURI())
                .build();

        return ResponseEntity
                .status(HttpStatus.CONFLICT)
                .body(res);
    }

    @ExceptionHandler(PackIndisponibleException.class)
    public ResponseEntity<?> handlePack(PackIndisponibleException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", ex.getMessage()));
    }
    @ExceptionHandler(CommandeNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleCommandeNotFound(CommandeNotFoundException ex) {
        return buildErrorResponse(HttpStatus.NOT_FOUND, "COMMANDE_NOT_FOUND", ex.getMessage());
    }

    @ExceptionHandler(CommandeStatusException.class)
    public ResponseEntity<Map<String, Object>> handleCommandeStatus(CommandeStatusException ex) {
        return buildErrorResponse(HttpStatus.CONFLICT, "COMMANDE_STATUS_INVALID", ex.getMessage());
    }

    @ExceptionHandler(StockInsuffisantException.class)
    public ResponseEntity<Map<String, Object>> handleStockInsuffisant(StockInsuffisantException ex) {
        return buildErrorResponse(HttpStatus.UNPROCESSABLE_ENTITY, "STOCK_INSUFFISANT", ex.getMessage());
    }

    @ExceptionHandler(jakarta.persistence.OptimisticLockException.class)
    public ResponseEntity<Map<String, Object>> handleOptimisticLock(jakarta.persistence.OptimisticLockException ex) {
        return buildErrorResponse(HttpStatus.CONFLICT, "CONCURRENT_MODIFICATION",
                "Une autre opération a modifié les données en parallèle. Veuillez réessayer.");
    }

    @ExceptionHandler(CommandeInvalideException.class)
    public ResponseEntity<?> handleCommandeInvalide(CommandeInvalideException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", ex.getMessage()));
    }

    private ResponseEntity<Map<String, Object>> buildErrorResponse(HttpStatus status, String errorCode, String message) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", status.value());
        body.put("errorCode", errorCode);
        body.put("message", message);
        return ResponseEntity.status(status).body(body);
    }
}
