package com.commande.gestion.service;

import com.commande.gestion.dto.notification.NotificationDto;
import com.commande.gestion.entity.Notification;
import com.commande.gestion.entity.Utilisateur;
import com.commande.gestion.entity.enums.NotificationPriorite;
import com.commande.gestion.entity.enums.NotificationType;
import com.commande.gestion.exception.BusinessException;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.mapper.NotificationMapper;
import com.commande.gestion.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final NotificationPushService notificationPushService;

    /**
     * Crée la notification en base et la pousse en live si le destinataire
     * est connecté. N'envoie AUCUN email — ça reste la responsabilité du
     * code appelant, via votre service email existant, en parallèle.
     */
    @Transactional
    public Notification notifier(
            Utilisateur destinataire,
            NotificationType type,
            String titre,
            String message,
            NotificationPriorite priorite) {

        Notification notification = Notification.builder()
                .destinataire(destinataire)
                .type(type)
                .titre(titre)
                .message(message)
                .priorite(priorite)
                .build();

        Notification saved = notificationRepository.save(notification);

        NotificationDto dto = NotificationMapper.toDto(saved);
        notificationPushService.pousserVersUtilisateur(destinataire.getUsername(), dto);

        return saved;
    }

    // Surcharge pratique — priorité INFO par défaut, le cas le plus courant
    public Notification notifier(Utilisateur destinataire, NotificationType type, String titre, String message) {
        return notifier(destinataire, type, titre, message, NotificationPriorite.INFO);
    }

    // NOUVEAU : appelé depuis le controller, avec vérification d'appartenance
    @Transactional
    public NotificationDto marquerCommeLue(Long notificationId, Long utilisateurConnecteId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification introuvable : " + notificationId));

        if (!notification.getDestinataire().getId().equals(utilisateurConnecteId)) {
            throw new BusinessException("Cette notification ne vous appartient pas.");
        }

        if (!notification.isLue()) {
            notification.marquerCommeLue();
            notificationRepository.save(notification);
        }

        return NotificationMapper.toDto(notification);
    }
}