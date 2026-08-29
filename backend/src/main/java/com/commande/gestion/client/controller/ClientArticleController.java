package com.commande.gestion.client.controller;


import com.commande.gestion.dto.article.ClientArticleFilters;
import com.commande.gestion.entity.Article;
import com.commande.gestion.entity.Categorie;
import com.commande.gestion.entity.Packaging;
import com.commande.gestion.entity.Volume;
import com.commande.gestion.repository.CategorieRepository;
import com.commande.gestion.repository.PackagingRepository;
import com.commande.gestion.repository.VolumeRepository;
import com.commande.gestion.service.ArticleService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/client/articles")
@RequiredArgsConstructor
public class ClientArticleController {

    private final ArticleService articleService;


    @GetMapping
    public ResponseEntity<?> getArticles(
            ClientArticleFilters filters,
            @RequestParam(value = "page", defaultValue = "1") Integer page,
            @RequestParam(value = "size", defaultValue = "10") Integer size
    ){
        Pageable pageable = PageRequest.of(Math.max(page - 1, 0), size);

        Page<Article> respnse = articleService.getAll(filters, pageable);

        return ResponseEntity.ok(
                Map.of("articles", respnse.getContent(),
                        "totalElements", respnse.getTotalElements(),
                        "totalPages", respnse.getTotalPages(),
                        "articlePerPage", size,
                        "currentPage", page)
        );
    }

    @RestController
    @RequestMapping("/api/client")
    @RequiredArgsConstructor
    public static class ClientFiltersController {
        private final CategorieRepository categorieRepository;
        private final VolumeRepository volumeRepository;
        private final PackagingRepository packagingRepository;

        @GetMapping("/filters")
        public ResponseEntity<?> getFilters( ){

            List<Categorie> categories = categorieRepository.findAll();
            List<Volume> volumes = volumeRepository.findAll();
            List<Packaging> packagings = packagingRepository.findAll();

            return ResponseEntity.ok(
                    Map.of("categories", categories,
                            "volumes", volumes,
                            "packagings", packagings)
            );
        }


        @PostMapping("/filters")
        public void search(){

        }

    }
}
