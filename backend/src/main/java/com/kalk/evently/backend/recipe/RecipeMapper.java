package com.kalk.evently.backend.recipe;

import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.masterdata.additive.AdditiveMapper;
import com.kalk.evently.backend.masterdata.allergen.AllergenMapper;
import com.kalk.evently.backend.masterdata.categories.CategoryMapper;
import com.kalk.evently.backend.masterdata.unit.UnitMapper;

public class RecipeMapper {

    private RecipeMapper() {
    }

    public static Recipe map(ApiProtocol.RecipeDTO dto) {
        Recipe recipe = new Recipe();
        dto.id().map(UUID::fromString).ifPresent(recipe::setId);
        recipe.setName(dto.title());
        recipe.setDescription(dto.description());
        recipe.setInstructions(dto.instructions());
        recipe.setNotes(dto.notes());

        recipe.setImageName(dto.imageName());
        recipe.setGalleryImages(dto.galleryImages().stream().map(RecipeImageMapper::map).collect(Collectors.toSet()));

        recipe.setTotalQuantity(dto.totalQuantity());
        recipe.setEstimatedTime(dto.estimatedTime());
        recipe.setBaseUnit(UnitMapper.map(dto.baseUnit()));

        recipe.setCategory(CategoryMapper.mapRecipeCategory(dto.category()));

        recipe.setIngredients(dto.ingredients().stream().map(RecipeIngredientMapper::map).collect(Collectors.toSet()));
        recipe.setIngredientRecipes(dto.ingredientRecipes().stream().map(SubRecipeMapper::map).collect(Collectors.toSet()));

        recipe.setPortions(dto.portions().stream().map(RecipePortionMapper::map).collect(Collectors.toSet()));
        recipe.setCalculations(dto.calculations().stream().map(RecipeCalculationMapper::map).collect(Collectors.toSet()));

        recipe.setAllergens(dto.allergens().stream().map(AllergenMapper::map).collect(Collectors.toSet()));
        recipe.setAdditives(dto.additives().stream().map(AdditiveMapper::map).collect(Collectors.toSet()));

        recipe.setActive(dto.active());
        recipe.setCreatedAt(dto.createdAt());
        dto.updatedAt().ifPresent(recipe::setUpdatedAt);

        return recipe;
    }

    public static ApiProtocol.RecipeDTO map(Recipe recipe) {
        return new ApiProtocol.RecipeDTO(
                Optional.of(recipe.getId().toString()),
                recipe.getName(),
                recipe.getDescription(),
                recipe.getInstructions(),
                recipe.getNotes(),
                recipe.getImageName(),
                recipe.getGalleryImages().stream().map(RecipeImageMapper::map).toList(),
                recipe.getTotalQuantity(),
                recipe.getEstimatedTime(),
                UnitMapper.map(recipe.getBaseUnit()),
                CategoryMapper.map(recipe.getCategory()),
                recipe.getIngredients().stream().map(RecipeIngredientMapper::map).toList(),
                recipe.getIngredientRecipes().stream().map(SubRecipeMapper::map).toList(),
                recipe.getPortions().stream().map(RecipePortionMapper::map).toList(),
                recipe.getCalculations().stream().map(RecipeCalculationMapper::map).toList(),
                recipe.getAllergens().stream().map(AllergenMapper::map).toList(),
                recipe.getAdditives().stream().map(AdditiveMapper::map).toList(),
                recipe.isActive(),
                recipe.getCreatedAt(),
                Optional.ofNullable(recipe.getUpdatedAt())
        );
    }
}
