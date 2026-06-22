package com.kalk.evently.backend.recipe;

import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;

public class RecipeImageMapper {

    private RecipeImageMapper() {
    }

    public static RecipeImage map(ApiProtocol.RecipeImageDTO dto) {
        RecipeImage image = new RecipeImage();
        dto.id().map(UUID::fromString).ifPresent(image::setId);
        image.setImageName(dto.imageName());
        image.setPosition(dto.position());
        return image;
    }

    public static ApiProtocol.RecipeImageDTO map(RecipeImage recipeImage) {
        return new ApiProtocol.RecipeImageDTO(
                Optional.of(recipeImage.getId().toString()),
                recipeImage.getImageName(),
                recipeImage.getPosition());
    }
}
