package com.commande.gestion.admin.controller;

import com.commande.gestion.entity.Categorie;
import com.commande.gestion.service.CategorieService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/categories")
@RequiredArgsConstructor
public class CategorieController {

    private final CategorieService categorieService;

    @GetMapping
    public ResponseEntity<List<Categorie>> getAll() {
        return ResponseEntity.ok(
                categorieService.getAll()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Categorie> getById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                categorieService.getById(id)
        );
    }

    @PostMapping
    public ResponseEntity<Categorie> create(
            @RequestBody Categorie categorie
    ) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(categorieService.create(categorie));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Categorie> update(
            @PathVariable Long id,
            @RequestBody Categorie categorie
    ) {

        return ResponseEntity.ok(
                categorieService.update(id, categorie)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id
    ) {

        categorieService.delete(id);

        return ResponseEntity.noContent().build();
    }
}