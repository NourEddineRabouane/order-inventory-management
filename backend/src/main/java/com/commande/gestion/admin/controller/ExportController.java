package com.commande.gestion.admin.controller;

import com.commande.gestion.admin.dto.request.ArticleExportRequestDto;
import com.commande.gestion.admin.dto.request.ClientExportRequestDto;
import com.commande.gestion.admin.service.ExportService;
import com.commande.gestion.dto.article.ArticleFilters;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@RestController
@RequestMapping("/api/admin/export")
@RequiredArgsConstructor
public class ExportController {

    private final ExportService exportService;

    @PostMapping("/articles")
    public ResponseEntity<?> exportArticles(@RequestBody ArticleExportRequestDto request){
        byte[] csvData = exportService.exportArticlesToCsv(request);
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        String filename = "export_articles_" + timestamp + ".csv";

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .contentType(MediaType.parseMediaType("text/csv; charset=UTF-8"))
                .body(csvData);
    }

    @PostMapping("/clients")
    public ResponseEntity<byte[]> exportClients(@RequestBody ClientExportRequestDto request) {
        byte[] csvData = exportService.exportClientsToCsv(request);
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        String filename = "export_clients_" + timestamp + ".csv";

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .contentType(MediaType.parseMediaType("text/csv; charset=UTF-8"))
                .body(csvData);
    }
}
