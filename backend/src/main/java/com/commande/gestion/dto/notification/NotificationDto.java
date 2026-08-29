package com.commande.gestion.dto.notification;

import com.commande.gestion.entity.enums.NotificationPriorite;
import com.commande.gestion.entity.enums.NotificationType;

import java.time.LocalDateTime;

public record NotificationDto(
        Long id,
        NotificationType type,
        String titre,
        String message,
        NotificationPriorite priorite,
        boolean lue,
        LocalDateTime dateCreation
) {}