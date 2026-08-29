package com.commande.gestion.admin.service;


import com.commande.gestion.admin.dto.request.ArticleExportRequestDto;
import com.commande.gestion.admin.dto.request.ClientExportRequestDto;
import com.commande.gestion.entity.Article;
import com.commande.gestion.entity.Client;
import com.commande.gestion.repository.ArticleRepository;
import com.commande.gestion.repository.ClientRepository;
import com.opencsv.CSVWriterBuilder;
import com.opencsv.ICSVWriter;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import jakarta.persistence.criteria.Predicate;

import java.io.ByteArrayOutputStream;
import java.io.OutputStreamWriter;
import java.nio.charset.StandardCharsets;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExportService {
    private final ArticleRepository articleRepository;
    private final ClientRepository clientRepository;

    // --- EXPORT ARTICLES ---
    @Transactional(readOnly = true)
    public byte[] exportArticlesToCsv(ArticleExportRequestDto request) {
        Specification<Article> spec = buildSpecification(request);
        List<Article> articles = articleRepository.findAll(spec);

        try (ByteArrayOutputStream baos = new ByteArrayOutputStream();
             OutputStreamWriter osw = new OutputStreamWriter(baos, StandardCharsets.UTF_8);
             ICSVWriter csvWriter = new CSVWriterBuilder(osw)
                     .withSeparator(request.getDelimiter())
                     .build()) {

            // UTF-8 BOM for Excel compatibility
            baos.write(0xEF);
            baos.write(0xBB);
            baos.write(0xBF);

            List<String> columns = request.getSelectedColumns();

            // 1. Write Header
            if (request.isIncludeHeader()) {
                csvWriter.writeNext(columns.toArray(new String[0]));
            }

            // 2. Write Data Rows
            DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

            for (Article article : articles) {
                List<String> row = new ArrayList<>();
                for (String col : columns) {
                    row.add(mapFieldToString(article, col, dateFormatter));
                }
                csvWriter.writeNext(row.toArray(new String[0]));
            }

            csvWriter.flush();
            return baos.toByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Erreur lors de la génération du fichier CSV", e);
        }
    }

    private String mapFieldToString(Article article, String column, DateTimeFormatter formatter) {
        return switch (column) {
            case "id" -> article.getId() != null ? article.getId().toString() : "";
            case "reference" -> article.getReference() != null ? article.getReference() : "";
            case "libelle" -> article.getLibelle() != null ? article.getLibelle() : "";
            case "categorie" -> article.getCategorie() != null ? article.getCategorie().getLibelle() : "";
            case "packaging" -> article.getPackaging() != null ? article.getPackaging().getLibelle() : "";
            case "volume" -> article.getVolume() != null
                    ? String.format("%.2f %s", article.getVolume().getValue(), article.getVolume().getUnitee())
                    : "";
            case "prix" -> article.getPrix() != null ? String.format("%.2f", article.getPrix()) : "0.00";
            case "stock" -> article.getStock() != null ? article.getStock().toString() : "0";
            case "stockAlerte" -> article.getStockAlerte() != null ? article.getStockAlerte().toString() : "0";
            case "status" -> article.getStatus() != null ? article.getStatus().name() : "";
            case "dateCreation" -> article.getDateCreation() != null ? article.getDateCreation().format(formatter) : "";
            default -> "";
        };
    }

    private Specification<Article> buildSpecification(ArticleExportRequestDto req) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (req.getCategorieId() != null) {
                predicates.add(cb.equal(root.get("categorie").get("id"), req.getCategorieId()));
            }
            if (req.getStatus() != null) {
                predicates.add(cb.equal(root.get("status"), req.getStatus()));
            }
            if (Boolean.TRUE.equals(req.getLowStockOnly())) {
                predicates.add(cb.lessThanOrEqualTo(root.get("stock"), root.get("stockAlerte")));
            }
            if (req.getSearch() != null && !req.getSearch().isBlank()) {
                String searchPattern = "%" + req.getSearch().trim().toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("libelle")), searchPattern),
                        cb.like(cb.lower(root.get("reference")), searchPattern)
                ));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }

    // --- EXPORT CLIENTS ---
    @Transactional(readOnly = true)
    public byte[] exportClientsToCsv(ClientExportRequestDto request) {
        Specification<Client> spec = buildClientSpecification(request);
        List<Client> clients = clientRepository.findAll(spec);

        try (ByteArrayOutputStream baos = new ByteArrayOutputStream();
             OutputStreamWriter osw = new OutputStreamWriter(baos, StandardCharsets.UTF_8);
             ICSVWriter csvWriter = new CSVWriterBuilder(osw)
                     .withSeparator(request.getDelimiter())
                     .build()) {

            // UTF-8 BOM
            baos.write(0xEF);
            baos.write(0xBB);
            baos.write(0xBF);

            List<String> columns = request.getSelectedColumns();

            if (request.isIncludeHeader()) {
                csvWriter.writeNext(columns.toArray(new String[0]));
            }

            DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

            for (Client client : clients) {
                List<String> row = new ArrayList<>();
                for (String col : columns) {
                    row.add(mapClientFieldToString(client, col, dateFormatter));
                }
                csvWriter.writeNext(row.toArray(new String[0]));
            }

            csvWriter.flush();
            return baos.toByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Erreur lors de la génération du fichier CSV des clients", e);
        }
    }

    private String mapClientFieldToString(Client client, String column, DateTimeFormatter formatter) {
        var user = client.getUtilisateur();
        return switch (column) {
            case "id" -> client.getId() != null ? client.getId().toString() : "";
            case "nom" -> user != null && user.getNom() != null ? user.getNom() : "";
            case "prenom" -> user != null && user.getPrenom() != null ? user.getPrenom() : "";
            case "email" -> user != null && user.getEmail() != null ? user.getEmail() : "";
            case "nomSociete" -> client.getNomSociete() != null ? client.getNomSociete() : "";
            case "telephone" -> client.getTelephone() != null ? client.getTelephone() : "";
            case "ville" -> client.getVille() != null ? client.getVille() : "";
            case "adresse" -> client.getAdresse() != null ? client.getAdresse() : "";
            case "status" -> user != null && user.getStatus() != null ? user.getStatus().name() : "";
            case "dateCreation" -> client.getDateCreation() != null ? client.getDateCreation().format(formatter) : "";
            default -> "";
        };
    }

    private Specification<Client> buildClientSpecification(ClientExportRequestDto req) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (req.getVille() != null && !req.getVille().isBlank()) {
                predicates.add(cb.equal(cb.lower(root.get("ville")), req.getVille().trim().toLowerCase()));
            }

            if (req.getStatus() != null) {
                predicates.add(cb.equal(root.get("utilisateur").get("status"), req.getStatus()));
            }

            if (req.getSearch() != null && !req.getSearch().isBlank()) {
                String pattern = "%" + req.getSearch().trim().toLowerCase() + "%";
                var userJoin = root.get("utilisateur");

                predicates.add(cb.or(
                        cb.like(cb.lower(userJoin.get("nom")), pattern),
                        cb.like(cb.lower(userJoin.get("prenom")), pattern),
                        cb.like(cb.lower(userJoin.get("email")), pattern),
                        cb.like(cb.lower(root.get("nomSociete")), pattern),
                        cb.like(cb.lower(root.get("telephone")), pattern)
                ));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
