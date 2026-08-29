package com.commande.gestion.repository;

import com.commande.gestion.entity.Packaging;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface PackagingRepository extends JpaRepository<Packaging, Long> {

    Optional<Packaging> findByLibelle(String libelle);

    boolean existsByLibelle(String libelle);
}
