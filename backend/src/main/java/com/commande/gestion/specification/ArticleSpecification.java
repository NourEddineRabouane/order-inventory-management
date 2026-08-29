package com.commande.gestion.specification;


import com.commande.gestion.dto.article.ArticleFilters;
import com.commande.gestion.dto.article.ClientArticleFilters;
import com.commande.gestion.entity.Article;
import com.commande.gestion.entity.Categorie;
import com.commande.gestion.entity.enums.StatusArticle;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;

public class ArticleSpecification {

    public static Specification<Article> withFilters(ArticleFilters filters) {
        return (root, query, cb) -> {

            List<Predicate> predicates = new ArrayList<>();

            if (filters.reference() != null){
                    predicates.add(cb.equal(root.get("reference"), filters.reference()));
            }

            if (filters.prix() != null) {
                predicates.add(cb.equal(root.get("prix"), filters.prix()));
            }
            if (filters.stock() != null) {
                predicates.add(cb.equal(root.get("stock"), filters.stock()));
            }
            if (filters.status() != null && !filters.status().isBlank()) {
                predicates.add(cb.equal(root.get("status"), StatusArticle.valueOf(filters.status().toUpperCase())));
            }

            // Join to related entities by ID
            if (filters.categorieId() != null) {
                predicates.add(cb.equal(root.get("categorie").get("id"), filters.categorieId()));
            }
            if (filters.packagingId() != null) {
                predicates.add(cb.equal(root.get("packaging").get("id"), filters.packagingId()));
            }
            if (filters.volumeId() != null) {
                predicates.add(cb.equal(root.get("volume").get("id"), filters.volumeId()));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }

    // for getting articles for the clients
    public static Specification<Article> withFiltersForClients(ClientArticleFilters filters){
       return (root, query, cb) -> {
           List<Predicate> predicates = new ArrayList<>();

           if (filters.search() != null && !filters.search().isBlank()) {
               String pattern = "%" + filters.search().trim().toLowerCase() + "%";

               Join<Article, Categorie> categorieJoin = root.join("categorie", JoinType.LEFT);

               Predicate libelleMatch = cb.like(cb.lower(root.get("libelle")), pattern);
               Predicate categorieMatch = cb.like(cb.lower(categorieJoin.get("libelle")), pattern);

               predicates.add(cb.or(libelleMatch, categorieMatch));
           }

           if (filters.categorieId() != null) {
               predicates.add(cb.equal(root.get("categorie").get("id"), filters.categorieId()));
           }

           if (filters.volumeId() != null){
               predicates.add(cb.equal(root.get("volume").get("id"), filters.volumeId()));
           }

           if (filters.packagingId() != null){
               predicates.add(cb.equal(root.get("packaging").get("id"), filters.packagingId()));
           }

           return cb.and(predicates.toArray(new Predicate[0]));
       };
    }

}