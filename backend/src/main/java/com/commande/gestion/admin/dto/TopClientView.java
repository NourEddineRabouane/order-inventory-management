package com.commande.gestion.admin.dto;

import java.math.BigDecimal;

public interface TopClientView {
    Long getClientId();
    String getNomSociete();
    BigDecimal getMontantTotal();
    Long getNombreCommandes();
    String getPrenom();
    String getNom();
}
