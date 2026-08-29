package com.commande.gestion.utils;


import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.commande.gestion.dto.article.CloudinaryUploadResult;
import com.commande.gestion.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class CloudinaryImageUploder {
    private final Cloudinary cloudinary;

    public CloudinaryUploadResult upload(MultipartFile file) {

        try {
            System.out.println("image: " + file.getName());
            Map<?, ?> result = cloudinary.uploader().upload(
                    file.getBytes(),
                    ObjectUtils.asMap(
                            "resource_type", "image"
                    )
            );

            String publicId = (String) result.get("public_id");
            String secureUrl = (String) result.get("secure_url");

            return new CloudinaryUploadResult(
                    publicId,
                    secureUrl
            );

        } catch (IOException e) {

            throw new BusinessException(
                    "Erreur lors de l'upload de l'image"
            );
        }
    }

    public void delete(String publicId) {
        try {
            cloudinary.uploader().destroy(
                    publicId,
                    ObjectUtils.emptyMap()
            );
        } catch (IOException e) {
            throw new BusinessException(
                    "Erreur lors de la suppression de l'image"
            );
        }
    }
}
