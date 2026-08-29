package com.commande.gestion.service;

import com.commande.gestion.entity.Article;
import com.commande.gestion.entity.Categorie;
import com.commande.gestion.exception.BusinessException;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.repository.ArticleRepository;
import com.commande.gestion.repository.CategorieRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategorieService {

    private final CategorieRepository categorieRepository;
    private final ArticleRepository articleRepository;

    public List<Categorie> getAll() {
        return categorieRepository.findAll();
    }

    public Categorie getById(Long id) {

        return categorieRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Categorie avec l'id " + id + " introuvable"
                        )
                );
    }

    public Categorie create(Categorie categorie) {

        if (categorie.getLibelle() == null ||
                categorie.getLibelle().isBlank()) {

            throw new BusinessException(
                    "Le libelle de la categorie est obligatoire"
            );
        }

        return categorieRepository.save(categorie);
    }

    public Categorie update(Long id, Categorie categorie) {

        Categorie existing = getById(id);

        if (categorie.getLibelle() == null ||
                categorie.getLibelle().isBlank()) {

            throw new BusinessException(
                    "Le libelle de la categorie est obligatoire"
            );
        }

        existing.setLibelle(categorie.getLibelle());

        return categorieRepository.save(existing);
    }

    public void delete(Long id) {

        Categorie categorie = getById(id);

        // Detach articles instead of deleting them
        List<Article> articles = articleRepository.findByCategorieId(id);
        articles.forEach(article -> article.setCategorie(null));
        articleRepository.saveAll(articles);

        categorieRepository.delete(categorie);
    }
}