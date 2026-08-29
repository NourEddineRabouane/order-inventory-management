package com.commande.gestion.controller;

import com.commande.gestion.dto.notification.NotificationCountDto;
import com.commande.gestion.dto.notification.NotificationDto;
import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.mapper.NotificationMapper;
import com.commande.gestion.repository.NotificationRepository;
import com.commande.gestion.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationRepository notificationRepository;
    private final NotificationService notificationService;

    @GetMapping
    public ResponseEntity<Page<NotificationDto>> mesNotifications(
            @AuthenticationPrincipal Utilisateur utilisateur,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        Page<NotificationDto> notifications = notificationRepository
                .findByDestinataireIdOrderByDateCreationDesc(utilisateur.getId(), PageRequest.of(page, size))
                .map(NotificationMapper::toDto);

        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/count")
    public ResponseEntity<NotificationCountDto> compterNonLues(
            @AuthenticationPrincipal Utilisateur utilisateur) {

        long count = notificationRepository.countByDestinataireIdAndLueFalse(utilisateur.getId());
        return ResponseEntity.ok(new NotificationCountDto(count));
    }

    @PatchMapping("/{id}/lue")
    public ResponseEntity<NotificationDto> marquerCommeLue(
            @AuthenticationPrincipal Utilisateur utilisateur,
            @PathVariable Long id) {

        NotificationDto dto = notificationService.marquerCommeLue(id, utilisateur.getId());
        return ResponseEntity.ok(dto);
    }

    @PatchMapping("/lue-toutes")
    public ResponseEntity<Void> marquerToutesCommeLues(
            @AuthenticationPrincipal Utilisateur utilisateur) {

        notificationRepository.marquerToutesCommeLues(utilisateur.getId());
        return ResponseEntity.noContent().build();
    }
}