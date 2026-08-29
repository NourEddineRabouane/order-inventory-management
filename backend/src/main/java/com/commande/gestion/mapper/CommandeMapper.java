package com.commande.gestion.mapper;

import com.commande.gestion.admin.dto.response.ClientCommandeResponse;
import com.commande.gestion.admin.dto.response.CommandeAdminResponse;
import com.commande.gestion.admin.dto.response.CommandeDetailResponse;
import com.commande.gestion.admin.dto.response.LigneCommandeResponse;
import com.commande.gestion.dto.commande.CommandeSummaryView;
import com.commande.gestion.dto.commande.CommandesResponseDto;
import com.commande.gestion.dto.commande.LigneCommandeView;
import com.commande.gestion.entity.Client;
import com.commande.gestion.entity.Commande;
import com.commande.gestion.entity.LigneCommande;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;


public class CommandeMapper {

    // ---------------------------  ADMIN ---------------------
    public static CommandeAdminResponse toAdminResponse(Commande commande) {
        var client = commande.getClient();
        String nomComplet = (client.getUtilisateur() != null)
                ? client.getUtilisateur().getPrenom() + " " + client.getUtilisateur().getNom()
                : null;

        return new CommandeAdminResponse(
                commande.getId(),
                commande.getReference(),
                client.getNomSociete(),
                nomComplet,
                commande.getDateCreation(),
                commande.getStatus(),
                BigDecimal.valueOf(commande.getMontantTotal()),
                commande.getLignesCommande().size()
        );
    }

    public static CommandeDetailResponse toDetailResponse(Commande commande) {
        var lignes = commande.getLignesCommande().stream()
                .map(CommandeMapper::toLigneResponse)
                .collect(Collectors.toList());

        BigDecimal montantCalcule = lignes.stream()
                .map(LigneCommandeResponse::sousTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new CommandeDetailResponse(
                commande.getId(),
                commande.getReference(),
                commande.getDateCreation(),
                commande.getDateValidation(),
                commande.getStatus(),
                BigDecimal.valueOf(commande.getMontantTotal()),
                montantCalcule,
                commande.isStockDeduit(),
                toClientResponse(commande.getClient()),
                lignes,
                commande.getMotifAnnulation() == null ? "" : commande.getMotifAnnulation(),
                commande.getAnnuleePar() == null ? "" : commande.getAnnuleePar().name(),
                commande.getDateAnnulation() != null ? commande.getDateAnnulation() : null
        );
    }

    public static ClientCommandeResponse toClientResponse(Client client) {
        var user = client.getUtilisateur();
        return new ClientCommandeResponse(
                client.getId(),
                user != null ? user.getNom() : null,
                user != null ? user.getPrenom() : null,
                user != null ? user.getEmail() : null,
                client.getNomSociete(),
                client.getTelephone(),
                client.getVille(),
                client.getAdresse()
        );
    }

    public static LigneCommandeResponse toLigneResponse(LigneCommande ligne) {
        var article = ligne.getArticleEffectif();
        var pack = ligne.getPack();

        String packDesc = (pack != null)
                ? "Pack de " + pack.getQuantity()
                : "Unité";

        return new LigneCommandeResponse(
                ligne.getId(),
                article != null ? article.getLibelle() : "Article inconnu",
                article != null ? article.getCategorie().getLibelle() : null,
                packDesc,
                pack != null ? pack.getQuantity() : 1,
                ligne.getQuantite(),
                ligne.getQuantiteUnites(),
                BigDecimal.valueOf(ligne.getPrixUnitaire()),
                ligne.getSousTotal()
        );
    }

    public static List<CommandeAdminResponse> toAdminResponseList(List<Commande> commandes) {
        return commandes.stream().map(CommandeMapper::toAdminResponse).collect(Collectors.toList());
    }

    // ---------------------------  CLIENT ---------------------
    public static CommandesResponseDto toCommandesResponseDto(Commande commande){
        // lignes
        List<CommandesResponseDto.Ligne> lignes = commande.getLignesCommande()
                .stream()
                .map((ligne) -> new CommandesResponseDto.Ligne(
                        ligne.getId(),
                        ligne.getQuantite(),
                        ligne.getPack().getPrix() * ligne.getQuantite(),
                        new CommandesResponseDto.Ligne.Article( ligne.getArticle().getLibelle(),
                                ligne.getArticle().getPackaging().getLibelle()),
                        new CommandesResponseDto.Ligne.Pack(
                                ligne.getPack().getQuantity(),
                                ligne.getPack().getPrix()
                        )
                ) )
                .toList();

        return new CommandesResponseDto(
                lignes,
                commande.getId(),
                commande.getReference(),
                commande.getDateCreation().toString(),
                commande.getStatus(),
                commande.getMontantTotal()
        );
    }

    public static CommandesResponseDto toDto(CommandeSummaryView c, List<LigneCommandeView> lignes) {
        List<CommandesResponseDto.Ligne> lignesDto = lignes.stream()
                .map(CommandeMapper::toLigneDto)
                .toList();

        return new CommandesResponseDto(
                lignesDto,
                c.getId(),
                c.getReference(),
                c.getDateCreation() != null ? c.getDateCreation().toString() : null,
                c.getStatus(),
                c.getTotal()
        );
    }

    // Utilisée quand une page de commandes est vide (aucun id à requêter pour les lignes)
    public static CommandesResponseDto toDtoSansLignes(CommandeSummaryView c) {
        return toDto(c, Collections.emptyList());
    }

    private static CommandesResponseDto.Ligne toLigneDto(LigneCommandeView l) {
        String format = buildFormat(l.getVolumeValue(), l.getVolumeUnitee(), l.getPackagingLibelle());

        return new CommandesResponseDto.Ligne(
                l.getId(),
                l.getQuantite(),
                l.getPrixUnitaire() * l.getQuantite(), // prixTotal = prix du pack au moment T x quantité
                new CommandesResponseDto.Ligne.Article(l.getArticleLibelle(), format),
                new CommandesResponseDto.Ligne.Pack(l.getPackQuantite(), l.getPackPrix())
        );
    }

    // "33cl · Canette", ou juste l'un des deux si l'autre est absent, ou null si aucun
    private static String buildFormat(Integer volumeValue, String volumeUnitee, String packagingLibelle) {
        String volume = (volumeValue != null && volumeUnitee != null)
                ? volumeValue + volumeUnitee
                : null;

        if (volume != null && packagingLibelle != null) return packagingLibelle + " · " + volume;
        if (volume != null) return volume;
        return packagingLibelle; // peut être null, c'est OK — le front gère l'absence
    }
}
