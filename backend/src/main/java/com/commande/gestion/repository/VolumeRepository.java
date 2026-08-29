package com.commande.gestion.repository;

import com.commande.gestion.entity.Volume;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface VolumeRepository extends JpaRepository<Volume, Long> {

    List<Volume> findByUnitee(String unitee);
}