package com.commande.gestion.admin.specification;

import com.commande.gestion.admin.dto.request.CommandeFilterRequest;
import com.commande.gestion.entity.Commande;
import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class CommandeSpecification {

    public static Specification<Commande> withFilter(CommandeFilterRequest filter) {
        return (root, query, cb) -> {
            // Évite le DISTINCT nécessaire si on join sur collection (ici on ne join que sur ToOne)
            List<Predicate> predicates = new ArrayList<>();

            if (filter == null) {
                    return cb.conjunction();
            }

            // Filtre par reference de commande exact
            if (filter.commandeReference() != null) {
                predicates.add(cb.equal(root.get("reference"), filter.commandeReference()));
            }

            // Filtre par statut
            if (filter.status() != null) {
                predicates.add(cb.equal(root.get("status"), filter.status()));
            }

            // Filtre par client (ID)
            if (filter.clientId() != null) {
                predicates.add(cb.equal(root.get("client").get("id"), filter.clientId()));
            }

            // Filtre par nom de société (LIKE, insensible à la casse)
            if (filter.nomSociete() != null && !filter.nomSociete().isBlank()) {
                predicates.add(cb.like(
                        cb.lower(root.get("client").get("nomSociete")),
                        "%" + filter.nomSociete().toLowerCase() + "%"
                ));
            }

            // Filtre par email du client
            if (filter.emailClient() != null && !filter.emailClient().isBlank()) {
                predicates.add(cb.like(
                        cb.lower(root.get("client").get("utilisateur").get("email")),
                        "%" + filter.emailClient().toLowerCase() + "%"
                ));
            }

            // Filtre par période de date
            if (filter.dateDebut() != null) {
                predicates.add(cb.greaterThanOrEqualTo(
                        root.get("dateCreation"),
                        filter.dateDebut().atStartOfDay()
                ));
            }
            if (filter.dateFin() != null) {
                predicates.add(cb.lessThanOrEqualTo(
                        root.get("dateCreation"),
                        filter.dateFin().atTime(23, 59, 59)
                ));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}