package com.commande.gestion.client.controller;

import com.commande.gestion.dto.client.ProfileResponseDto;
import com.commande.gestion.dto.client.UpdateProfileRequestDto;
import com.commande.gestion.service.CurrentUserService;
import com.commande.gestion.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/client/profile")
@RequiredArgsConstructor
public class ClientProfileController {

    private final CurrentUserService currentUserService;
    private final ProfileService profileService;

    @GetMapping
    public ResponseEntity<ProfileResponseDto> getProfile(){
        return ResponseEntity.ok(
                profileService.getProfile(
                        currentUserService.getUsername()
                )
        );
    }

    @PatchMapping
    public ResponseEntity<?> updateProfile(@RequestBody UpdateProfileRequestDto request){
        profileService.updateClientProfile(request, currentUserService.getUsername());

        return ResponseEntity.noContent().build();
    }
}
