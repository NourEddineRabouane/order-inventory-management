package com.commande.gestion.service;

import com.commande.gestion.entity.Article;
import com.commande.gestion.entity.Packaging;
import com.commande.gestion.exception.BusinessException;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.repository.ArticleRepository;
import com.commande.gestion.repository.PackagingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PackagingService {

    private final PackagingRepository packagingRepository;
    private final ArticleRepository articleRepository;

    public List<Packaging> getAll() {
        return packagingRepository.findAll();
    }

    public Packaging getById(Long id) {

        return packagingRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Packaging avec l'id " + id + " introuvable"
                        )
                );
    }

    public Packaging create(Packaging packaging) {

        validate(packaging);

        return packagingRepository.save(packaging);
    }

    public Packaging update(Long id, Packaging packaging) {

        Packaging existing = getById(id);

        validate(packaging);

        existing.setLibelle(packaging.getLibelle());

        return packagingRepository.save(existing);
    }

    public void delete(Long id) {

        Packaging packaging = getById(id);

        // Detach articles instead of deleting them
        List<Article> articles = articleRepository.findByPackagingId(id);
        articles.forEach(article -> article.setPackaging(null));
        articleRepository.saveAll(articles);

        packagingRepository.delete(packaging);
    }

    private void validate(Packaging packaging) {

        if (packaging.getLibelle() == null ||
                packaging.getLibelle().isBlank()) {

            throw new BusinessException(
                    "Le libelle du packaging est obligatoire"
            );
        }
    }
}