package com.commande.gestion.specification;


import com.commande.gestion.entity.Client;
import com.commande.gestion.entity.enums.StatusUtilisateur;
import com.commande.gestion.entity.Utilisateur;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.List;

public class ClientSpecification {

    public static Specification<Client> getClientsByFilters(StatusUtilisateur status, String search) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            Join<Client, Utilisateur> utilisateurJoin = root.join("utilisateur");

            // Filtre par statut (si fourni)
            if (status != null) {
                predicates.add(cb.equal(utilisateurJoin.get("status"), status));
            }

            // Filtre par mot-clé de recherche (nom, prénom, société, email)
            if (StringUtils.hasText(search) && !search.isBlank() && !search.isEmpty()) {
                String searchPattern = "%" + search.trim().toLowerCase() + "%";

                Predicate nomMatch = cb.like(cb.lower(utilisateurJoin.get("nom")), searchPattern);
                Predicate prenomMatch = cb.like(cb.lower(utilisateurJoin.get("prenom")), searchPattern);
                Predicate emailMatch = cb.like(cb.lower(utilisateurJoin.get("email")), searchPattern);
                Predicate societeMatch = cb.like(cb.lower(root.get("nomSociete")), searchPattern);

                predicates.add(cb.or(nomMatch, prenomMatch, emailMatch, societeMatch));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
