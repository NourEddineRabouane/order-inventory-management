package com.commande.gestion.admin.dto.request;

import com.commande.gestion.entity.enums.StatusUtilisateur;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class ClientExportRequestDto {

    private String ville;
    private StatusUtilisateur status;
    private String search;

    private List<String> selectedColumns = List.of(
            "id", "nom", "prenom", "email", "nomSociete",
            "telephone", "ville", "adresse", "status", "dateCreation"
    );
    private char delimiter = ';';
    private boolean includeHeader = true;
}
