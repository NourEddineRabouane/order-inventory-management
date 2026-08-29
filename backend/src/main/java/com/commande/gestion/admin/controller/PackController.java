package com.commande.gestion.admin.controller;

import com.commande.gestion.dto.pack.PackRequestDto;
import com.commande.gestion.entity.Pack;
import com.commande.gestion.service.PackService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/packs")
@RequiredArgsConstructor
public class PackController {

    private final PackService packService;

    @GetMapping
    public ResponseEntity<List<Pack>> getAll() {
        return ResponseEntity.ok(
                packService.getAll()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Pack> getById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                packService.getById(id)
        );
    }

    @PostMapping("/article/{articleId}")
    public ResponseEntity<Pack> create(
            @PathVariable Long articleId,
            @RequestBody PackRequestDto request
    ) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(packService.create(articleId, request));
    }

    @PutMapping("/{id}/article/{articleId}")
    public ResponseEntity<Pack> update(
            @PathVariable Long id,
            @PathVariable Long articleId,
            @RequestBody PackRequestDto request
    ) {

        return ResponseEntity.ok(
                packService.update(id, articleId, request)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id
    ) {

        packService.delete(id);

        return ResponseEntity.noContent().build();
    }
}