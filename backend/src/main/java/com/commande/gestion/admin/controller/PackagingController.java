package com.commande.gestion.admin.controller;

import com.commande.gestion.entity.Packaging;
import com.commande.gestion.service.PackagingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/packagings")
@RequiredArgsConstructor
public class PackagingController {

    private final PackagingService packagingService;

    @GetMapping
    public ResponseEntity<List<Packaging>> getAll() {
        return ResponseEntity.ok(
                packagingService.getAll()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Packaging> getById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                packagingService.getById(id)
        );
    }

    @PostMapping
    public ResponseEntity<Packaging> create(
            @RequestBody Packaging packaging
    ) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(packagingService.create(packaging));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Packaging> update(
            @PathVariable Long id,
            @RequestBody Packaging packaging
    ) {

        return ResponseEntity.ok(
                packagingService.update(id, packaging)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id
    ) {

        packagingService.delete(id);

        return ResponseEntity.noContent().build();
    }
}