package com.commande.gestion.service;

import com.commande.gestion.dto.article.*;
import com.commande.gestion.entity.*;
import com.commande.gestion.entity.enums.StatusArticle;
import com.commande.gestion.exception.BusinessException;
import com.commande.gestion.exception.ResourceNotFoundException;
import com.commande.gestion.repository.*;
import com.commande.gestion.specification.ArticleSpecification;
import com.commande.gestion.utils.CloudinaryImageUploder;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ArticleService {

    private final ArticleRepository articleRepository;
    private final CategorieRepository categorieRepository;
    private final PackagingRepository packagingRepository;
    private final VolumeRepository volumeRepository;
    private final CloudinaryImageUploder imageUploder;
    private final ImageRepository imageRepository;

    // For admin
    public Page<ArticleResponse> getAll(ArticleFilters filters, Pageable pageable) {
        Page<Article> articles = articleRepository.findAll(
                ArticleSpecification.withFilters(filters),
                pageable
        );
        return articles.map(this::articleMapToResponse);
    }

    // For client
    public Page<Article> getAll(ClientArticleFilters filters, Pageable pageable){
        return articleRepository.findAll(
                ArticleSpecification.withFiltersForClients(filters),
                pageable
        );
    }

    public long getByStatus(String status){
        if (status.toUpperCase().equals("DISPONIBLE"))
            return articleRepository.countByStatus(StatusArticle.DISPONIBLE);
        return articleRepository.countByStatus(StatusArticle.INDISPONIBLE);

    }

    public Article getById(Long id) {

        return articleRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Article avec l'id " + id + " introuvable"
                        )
                );
    }

    public Article create(ArticleRequest request, List<MultipartFile> images) {

        validate(request);
        validateImages(images, 7);

        Categorie categorie = getCategorie(request.getCategorieId());

        Packaging packaging = getPackaging(request.getPackagingId());

        Volume volume = getVolume(request.getVolumeId());

        Article article = new Article();

        article.setCategorie(categorie);
        article.setPackaging(packaging);
        article.setVolume(volume);

        article.setReference(request.getReference());
        article.setLibelle(request.getLibelle());
        article.setPrix(request.getPrix());
        article.setStock(request.getStock());
        article.setStockAlerte(request.getStockAlerte());
        article.setStatus(request.getStatus());

        // upload images
        images.forEach(image -> {
            CloudinaryUploadResult result = imageUploder.upload(image);

            Image img = new Image();
            img.setPublicId(result.publicId());
            img.setSecureUrl(result.secureUrl());

            article.addImage( img);
        });

        return articleRepository.save(article);
    }

    public Article update(Long id, ArticleRequest request, List<MultipartFile> images) {

        Article article = getById(id);

        validate(request);
        validateImages(images, 7 - article.getImages().size());

        Categorie categorie = getCategorie(request.getCategorieId());

        Packaging packaging = getPackaging(request.getPackagingId());

        Volume volume = getVolume(request.getVolumeId());

        article.setCategorie(categorie);
        article.setPackaging(packaging);
        article.setVolume(volume);

        article.setReference(request.getReference());
        article.setLibelle(request.getLibelle());
        article.setPrix(request.getPrix());
        article.setStock(request.getStock());
        article.setStockAlerte(request.getStockAlerte());
        article.setStatus(request.getStatus());

        // upload new images
        if ( images != null && !images.isEmpty())
            images.forEach(image -> {
                CloudinaryUploadResult result = imageUploder.upload(image);

                Image img = new Image();
                img.setPublicId(result.publicId());
                img.setSecureUrl(result.secureUrl());

                article.addImage( img);
            });

        return articleRepository.save(article);
    }

    // delete image
    @Transactional
    public void deleteImage(Long articleId, Long imageId) {

        Article article = getById(articleId);

        Image image = article.getImages()
                .stream()
                .filter(img -> img.getId().equals(imageId))
                .findFirst()
                .orElseThrow(() ->
                        new BusinessException("Image introuvable")
                );

        imageUploder.delete(image.getPublicId());

        article.removeImage(image);

        imageRepository.delete(image);
    }

    public void delete(Long id) {

        Article article = getById(id);

        articleRepository.delete(article);
    }

    private Categorie getCategorie(Long id) {

        return categorieRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Categorie avec l'id " + id + " introuvable"
                        )
                );
    }

    private Packaging getPackaging(Long id) {

        return packagingRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Packaging avec l'id " + id + " introuvable"
                        )
                );
    }

    private Volume getVolume(Long id) {

        return volumeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Volume avec l'id " + id + " introuvable"
                        )
                );
    }

    private void validate(ArticleRequest request) {

        if ( request.getReference() == null ||
        request.getReference().isBlank()){
            throw new BusinessException(
                    "La reference de l'article est obligatoire"
            );
        }

        if (request.getLibelle() == null ||
                request.getLibelle().isBlank()) {

            throw new BusinessException(
                    "Le libelle de l'article est obligatoire"
            );
        }

        if (request.getPrix() == null ||
                request.getPrix() < 0) {

            throw new BusinessException(
                    "Le prix doit être supérieur ou égal à 0"
            );
        }

        if (request.getStock() == null ||
                request.getStock() < 0) {

            throw new BusinessException(
                    "Le stock doit être supérieur ou égal à 0"
            );
        }

        if (request.getStockAlerte() == null ||
                request.getStockAlerte() < 0) {

            throw new BusinessException(
                    "Le seuil d'alerte doit être supérieur ou égal à 0"
            );
        }

        if (request.getCategorieId() == null) {
            throw new BusinessException(
                    "La categorie est obligatoire"
            );
        }

        if (request.getPackagingId() == null) {
            throw new BusinessException(
                    "Le packaging est obligatoire"
            );
        }

        if (request.getVolumeId() == null) {
            throw new BusinessException(
                    "Le volume est obligatoire"
            );
        }

        if (request.getStatus() == null) {
            throw new BusinessException(
                    "Le status est obligatoire"
            );
        }
    }

    private void validateImages(List<MultipartFile> images, int max_size) {

        if (images == null || images.isEmpty()) {
            return;
        }

        if (images.size() > max_size) {
            throw new BusinessException(
                    "Un article ne peut pas avoir plus de "+ max_size +" images"
            );
        }

        for (MultipartFile image : images) {

            if (image.isEmpty()) {
                throw new BusinessException(
                        "Une image ne peut pas être vide"
                );
            }

            if (!image.getContentType().startsWith("image/")) {
                throw new BusinessException(
                        "Tous les fichiers doivent être des images"
                );
            }
        }
    }

    private ArticleResponse articleMapToResponse(Article article){
        return ArticleResponse.builder()
                .id(article.getId())
                .reference(article.getReference())
                .libelle(article.getLibelle())
                .categorie(article.getCategorie() != null ? article.getCategorie().getLibelle():null)
                .packaging(article.getPackaging() != null ? article.getPackaging().getLibelle(): null)
                .prix(article.getPrix())
                .stock(article.getStock())
                .stockAlerte(article.getStockAlerte())
                .volume(
                        article.getVolume() != null ? article.getVolume().getValue() + " " + article.getVolume().getUnitee() : null)
                .status(article.getStatus())
                .build();

    }
}