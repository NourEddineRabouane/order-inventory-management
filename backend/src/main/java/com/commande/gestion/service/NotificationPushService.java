package com.commande.gestion.service;

import com.commande.gestion.dto.notification.NotificationDto;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class NotificationPushService {

    private final SimpMessagingTemplate messagingTemplate;

    public void pousserVersUtilisateur(String emailDestinataire, NotificationDto notification) {
        messagingTemplate.convertAndSendToUser(
                emailDestinataire,
                "/queue/notifications",
                notification
        );
    }
}