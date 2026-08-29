package com.commande.gestion.dto.commande;

public interface LigneCommandeView {
    Long getCommandeId();
    Long getId();
    Integer getQuantite();
    Double getPrixUnitaire();
    String getArticleLibelle();
    Integer getPackQuantite();
    Double getPackPrix();
    Integer getVolumeValue();
    String getVolumeUnitee();
    String getPackagingLibelle();
}



