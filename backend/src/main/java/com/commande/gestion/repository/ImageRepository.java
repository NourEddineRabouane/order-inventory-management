package com.commande.gestion.repository;

import com.commande.gestion.entity.Image;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ImageRepository extends JpaRepository<Image, Long> {

    List<Image> findByArticleId(Long articleId);
    Optional<Image> findByPublicId(String publicId);
}
