package com.commande.gestion.admin.controller;

import com.commande.gestion.entity.Volume;
import com.commande.gestion.service.VolumeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/volumes")
@RequiredArgsConstructor
public class VolumeController {

    private final VolumeService volumeService;

    @GetMapping
    public ResponseEntity<List<Volume>> getAll() {
        return ResponseEntity.ok(
                volumeService.getAll()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Volume> getById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                volumeService.getById(id)
        );
    }

    @PostMapping
    public ResponseEntity<Volume> create(
            @RequestBody Volume volume
    ) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(volumeService.create(volume));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Volume> update(
            @PathVariable Long id,
            @RequestBody Volume volume
    ) {

        return ResponseEntity.ok(
                volumeService.update(id, volume)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id
    ) {

        volumeService.delete(id);

        return ResponseEntity.noContent().build();
    }
}