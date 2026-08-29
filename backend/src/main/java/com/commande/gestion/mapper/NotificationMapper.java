package com.commande.gestion.mapper;

import com.commande.gestion.dto.notification.NotificationDto;
import com.commande.gestion.entity.Notification;

public class NotificationMapper {

    public static NotificationDto toDto(Notification notification) {
        return new NotificationDto(
                notification.getId(),
                notification.getType(),
                notification.getTitre(),
                notification.getMessage(),
                notification.getPriorite(),
                notification.isLue(),
                notification.getDateCreation()
        );
    }
}