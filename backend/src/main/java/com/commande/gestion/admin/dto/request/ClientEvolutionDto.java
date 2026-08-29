package com.commande.gestion.admin.dto.request;

import java.time.LocalDate;

/**
 * Point de données pour le graphique d'évolution des nouveaux clients.
 */
public record ClientEvolutionDto(
        LocalDate date,
        long nouveauxClients
) {}