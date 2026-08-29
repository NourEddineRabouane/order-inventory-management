package com.commande.gestion.config;

import com.commande.gestion.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.server.ServerHttpRequest;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.WebSocketHandler;
import org.springframework.web.socket.server.support.DefaultHandshakeHandler;

import java.security.Principal;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class CustomHandshakeHandler extends DefaultHandshakeHandler {

    private final UtilisateurRepository utilisateurRepository;

    @Override
    protected Principal determineUser(
            ServerHttpRequest request,
            WebSocketHandler wsHandler,
            Map<String, Object> attributes) {

        String email = (String) attributes.get("email");
        if (email == null) return null;

        var utilisateur = utilisateurRepository.findByEmail(email).orElse(null);
        if (utilisateur == null) return null;

        // name = email, utilisé ensuite par convertAndSendToUser(email, ...)
        return new UsernamePasswordAuthenticationToken(
                utilisateur, null, utilisateur.getAuthorities());
    }
}