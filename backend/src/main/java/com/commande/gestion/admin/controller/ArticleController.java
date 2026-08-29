package com.commande.gestion.admin.controller;

import com.commande.gestion.dto.article.ArticleFilters;
import com.commande.gestion.dto.article.ArticleRequest;
import com.commande.gestion.dto.article.ArticleResponse;
import com.commande.gestion.entity.Article;
import com.commande.gestion.service.ArticleService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/articles")
@RequiredArgsConstructor
public class ArticleController {

    private final ArticleService articleService;

    @GetMapping
    public ResponseEntity<?> getAll(
            ArticleFilters filters,
            @RequestParam(name = "page", defaultValue = "1") Integer page,
            @RequestParam(name = "size", defaultValue = "6") Integer size
    ) {

        Pageable pageable = PageRequest.of(Math.max(page - 1, 0), size);

        Page<ArticleResponse> respnse = articleService.getAll(filters, pageable);  // pass pageable

        return ResponseEntity.ok( Map.of(
                "articlePerPage", size,
                "articles" , respnse.getContent(),
                "currentPage", page,
                "totalPages", respnse.getTotalPages(),
                "totalElements", respnse.getTotalElements(),
                "disponbileCount", articleService.getByStatus("DISPONIBLE"),
                "indisponibleCount", articleService.getByStatus("INDISPONIBLE")
        ) );
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(
            @PathVariable Long id
    ) {
        Article article = articleService.getById(id);

        return ResponseEntity.ok(article);
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ArticleResponse> create(
            @RequestPart("article") ArticleRequest request,
            @RequestPart(value = "images") List<MultipartFile> images
    ) {
        Article article = articleService.create(request, images);


        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(articleMapToResponse(article));
    }

    @PutMapping(value = "/{id}" ,consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Article> update(
            @PathVariable Long id,
            @RequestPart("article") ArticleRequest request,
            @RequestPart(value = "images", required = false) List<MultipartFile> images
    ) {

        return ResponseEntity.ok(
                articleService.update(id, request, images)
        );
    }

//    Delete certain image
    @DeleteMapping("/{id}/image/{imageId}")
    public ResponseEntity<?> deleteImage(
            @PathVariable("id") Long id,
            @PathVariable("imageId") Long imageId
    ){
        articleService.deleteImage(id ,imageId);

        return  ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id
    ) {

        articleService.delete(id);

        return ResponseEntity.noContent().build();
    }


    private ArticleResponse articleMapToResponse( Article article){
        return ArticleResponse.builder()
                .id(article.getId())
                .libelle(article.getLibelle())
                .categorie(article.getCategorie().getLibelle())
                .packaging(article.getPackaging().getLibelle())
                .prix(article.getPrix())
                .stock(article.getStock())
                .stockAlerte(article.getStockAlerte())
                .volume(article.getVolume().getValue() + " " + article.getVolume().getUnitee())
                .status(article.getStatus())
                .build();

    }
}