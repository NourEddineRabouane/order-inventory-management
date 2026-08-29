package com.commande.gestion.service;

import com.commande.gestion.dto.pack.PackRequestDto;
import com.commande.gestion.entity.Article;
import com.commande.gestion.entity.Pack;
import com.commande.gestion.entity.enums.StatusPack;
import com.commande.gestion.exception.BusinessException;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.repository.ArticleRepository;
import com.commande.gestion.repository.PackRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PackService {

    private final PackRepository packRepository;
    private final ArticleRepository articleRepository;

    public List<Pack> getAll() {
        return packRepository.findAll();
    }

    public Pack getById(Long id) {

        return packRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Pack avec l'id " + id + " introuvable"
                        )
                );
    }

    public Pack create(Long articleId, PackRequestDto requst) {

        validate(requst);

        Article article = articleRepository.findById(articleId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Article avec l'id " + articleId + " introuvable"
                        )
                );

        Pack pack = new Pack();

        pack.setPrix(requst.prix());
        pack.setStatus(requst.status().equalsIgnoreCase("INACTIF") ?
                StatusPack.INACTIF : StatusPack.ACTIF);
        pack.setQuantity(requst.quantity());


        pack.setArticle(article);

        return packRepository.save(pack);
    }

    public Pack update(Long id, Long articleId, PackRequestDto request) {

        validate(request);

        Pack existing = getById(id);

        Article article = articleRepository.findById(articleId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Article avec l'id " + articleId + " introuvable"
                        )
                );

        existing.setQuantity(request.quantity());
        existing.setPrix(request.prix());
        existing.setStatus(request.status().equalsIgnoreCase("INACTIF") ?
                StatusPack.INACTIF : StatusPack.ACTIF);
        existing.setArticle(article);

        return packRepository.save(existing);
    }

    public void delete(Long id) {

        Pack pack = getById(id);

        packRepository.delete(pack);
    }

    private void validate(PackRequestDto pack) {

        if (new Integer(pack.quantity()) == null ||
                pack.quantity() <= 0) {

            throw new BusinessException(
                    "La quantité doit être supérieure à 0"
            );
        }

        if (new Double(pack.prix()) == null || pack.prix() <= 0) {
            throw new BusinessException("Le prix doit etre superieure a 0");
        }


    }
}