package com.commande.gestion.service;


import com.commande.gestion.entity.Article;
import com.commande.gestion.entity.Volume;
import com.commande.gestion.exception.BusinessException;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.repository.ArticleRepository;
import com.commande.gestion.repository.VolumeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VolumeService {

    private final VolumeRepository volumeRepository;
    private final ArticleRepository articleRepository;

    public List<Volume> getAll() {
        return volumeRepository.findAll();
    }

    public Volume getById(Long id) {

        return volumeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Volume avec l'id " + id + " introuvable"
                        )
                );
    }

    public Volume create(Volume volume) {

        validate(volume);

        return volumeRepository.save(volume);
    }

    public Volume update(Long id, Volume volume) {

        Volume existing = getById(id);

        validate(volume);

        existing.setValue(volume.getValue());
        existing.setUnitee(volume.getUnitee());

        return volumeRepository.save(existing);
    }

    public void delete(Long id) {

        Volume volume = getById(id);
       // Detach articles instead of deleting them
        List<Article> articles = articleRepository.findByVolumeId(id);
        articles.forEach(article -> article.setVolume(null));
        articleRepository.saveAll(articles);

        volumeRepository.delete(volume);
    }

    private void validate(Volume volume) {

        if (volume.getValue() == null ||
                volume.getValue() <= 0) {

            throw new BusinessException(
                    "La valeur du volume doit être supérieure à 0"
            );
        }

        if (volume.getUnitee() == null ||
                volume.getUnitee().isBlank()) {

            throw new BusinessException(
                    "L'unité du volume est obligatoire"
            );
        }
    }
}