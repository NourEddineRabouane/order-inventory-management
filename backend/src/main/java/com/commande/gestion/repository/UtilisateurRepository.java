package com.commande.gestion.repository;

import com.commande.gestion.entity.enums.Role;
import com.commande.gestion.entity.enums.StatusUtilisateur;
import com.commande.gestion.entity.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {

    Optional<Utilisateur> findByEmail(String email);

    boolean existsByEmail(String email);

    List<Utilisateur> findByRole(Role role);

    List<Utilisateur> findByStatus(StatusUtilisateur status);

    Optional<Utilisateur> findClientById(Long id);
}
