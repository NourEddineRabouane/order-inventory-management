package com.commande.gestion.controller;

import com.commande.gestion.entity.Categorie;
import com.commande.gestion.repository.CategorieRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class CategorieControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private CategorieRepository categorieRepository;

    @BeforeEach
    void setUp() {
        categorieRepository.deleteAll();
    }

    @Test
    void shouldCreateCategorie() throws Exception {

        Categorie categorie = new Categorie();
        categorie.setLibelle("Gazeuzes");

        mockMvc.perform(
                        post("/api/categories")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(categorie))
                )
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.libelle").value("Gazeuzes"));
    }

    @Test
    void shouldGetCategorieById() throws Exception {

        Categorie categorie = new Categorie();
        categorie.setLibelle("Eau");

        Categorie saved = categorieRepository.save(categorie);

        mockMvc.perform(
                        get("/api/categories/" + saved.getId())
                )
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(saved.getId()))
                .andExpect(jsonPath("$.libelle").value("Eau"));
    }

    @Test
    void shouldUpdateCategorie() throws Exception {

        Categorie categorie = new Categorie();
        categorie.setLibelle("Ancien nom");

        Categorie saved = categorieRepository.save(categorie);

        Categorie updated = new Categorie();
        updated.setLibelle("Nouveau nom");

        mockMvc.perform(
                        put("/api/categories/" + saved.getId())
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(updated))
                )
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.libelle").value("Nouveau nom"));
    }

    @Test
    void shouldDeleteCategorie() throws Exception {

        Categorie categorie = new Categorie();
        categorie.setLibelle("Test");

        Categorie saved = categorieRepository.save(categorie);

        mockMvc.perform(
                        delete("/api/categories/" + saved.getId())
                )
                .andExpect(status().isNoContent());
    }

    @Test
    void shouldReturn404WhenCategorieDoesNotExist() throws Exception {

        mockMvc.perform(
                        get("/api/categories/999999")
                )
                .andExpect(status().isNotFound());
    }
}