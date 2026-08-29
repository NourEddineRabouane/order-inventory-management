package com.commande.gestion.controller;

import com.commande.gestion.dto.article.ArticleRequest;
import com.commande.gestion.entity.Categorie;
import com.commande.gestion.entity.Packaging;
import com.commande.gestion.entity.Volume;
import com.commande.gestion.entity.enums.StatusArticle;

import com.commande.gestion.repository.ArticleRepository;
import com.commande.gestion.repository.CategorieRepository;
import com.commande.gestion.repository.PackagingRepository;
import com.commande.gestion.repository.VolumeRepository;

import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ArticleControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private ArticleRepository articleRepository;

    @Autowired
    private CategorieRepository categorieRepository;

    @Autowired
    private PackagingRepository packagingRepository;

    @Autowired
    private VolumeRepository volumeRepository;

    @BeforeEach
    void setUp() {

        articleRepository.deleteAll();
        categorieRepository.deleteAll();
        packagingRepository.deleteAll();
        volumeRepository.deleteAll();
    }

    private Categorie createCategorie() {

        Categorie categorie = new Categorie();
        categorie.setLibelle("Gazeuzes");

        return categorieRepository.save(categorie);
    }

    private Packaging createPackaging() {

        Packaging packaging = new Packaging();
        packaging.setLibelle("Bouteille");

        return packagingRepository.save(packaging);
    }

    private Volume createVolume() {

        Volume volume = new Volume();
        volume.setValue(1.0);
        volume.setUnitee("L");

        return volumeRepository.save(volume);
    }

    private ArticleRequest createArticleRequest(
            Long categorieId,
            Long packagingId,
            Long volumeId
    ) {

        ArticleRequest request = new ArticleRequest();

        request.setCategorieId(categorieId);
        request.setPackagingId(packagingId);
        request.setVolumeId(volumeId);

        request.setLibelle("Coca Cola 1L");
        request.setPrix(10.50);
        request.setStock(100);
        request.setStockAlerte(20);
        request.setStatus(StatusArticle.DISPONIBLE);

        return request;
    }

    @Test
    void shouldCreateArticle() throws Exception {

        Categorie categorie = createCategorie();
        Packaging packaging = createPackaging();
        Volume volume = createVolume();

        ArticleRequest request =
                createArticleRequest(
                        categorie.getId(),
                        packaging.getId(),
                        volume.getId()
                );

        mockMvc.perform(
                        post("/api/articles")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request))
                )
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.libelle")
                        .value("Coca Cola 1L"))
                .andExpect(jsonPath("$.prix")
                        .value(10.50))
                .andExpect(jsonPath("$.stock")
                        .value(100));
    }

    @Test
    void shouldGetArticleById() throws Exception {

        Categorie categorie = createCategorie();
        Packaging packaging = createPackaging();
        Volume volume = createVolume();

        ArticleRequest request =
                createArticleRequest(
                        categorie.getId(),
                        packaging.getId(),
                        volume.getId()
                );

        String response = mockMvc.perform(
                        post("/api/articles")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request))
                )
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString();

        Long articleId =
                objectMapper.readTree(response)
                        .get("id")
                        .asLong();

        mockMvc.perform(
                        get("/api/articles/" + articleId)
                )
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(articleId))
                .andExpect(jsonPath("$.libelle")
                        .value("Coca Cola 1L"));
    }

    @Test
    void shouldReturn404WhenArticleDoesNotExist() throws Exception {

        mockMvc.perform(
                        get("/api/articles/999999")
                )
                .andExpect(status().isNotFound());
    }

    @Test
    void shouldReturn404WhenCategorieDoesNotExist() throws Exception {

        Packaging packaging = createPackaging();
        Volume volume = createVolume();

        ArticleRequest request =
                createArticleRequest(
                        999999L,
                        packaging.getId(),
                        volume.getId()
                );

        mockMvc.perform(
                        post("/api/articles")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request))
                )
                .andExpect(status().isNotFound());
    }

    @Test
    void shouldReturn400WhenPriceIsNegative() throws Exception {

        Categorie categorie = createCategorie();
        Packaging packaging = createPackaging();
        Volume volume = createVolume();

        ArticleRequest request =
                createArticleRequest(
                        categorie.getId(),
                        packaging.getId(),
                        volume.getId()
                );

        request.setPrix(-10.0);

        mockMvc.perform(
                        post("/api/articles")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request))
                )
                .andExpect(status().isBadRequest());
    }
}