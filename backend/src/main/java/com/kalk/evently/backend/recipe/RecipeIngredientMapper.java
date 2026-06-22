package com.kalk.evently.backend.recipe;

import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.ingredient.IngredientMapper;
import com.kalk.evently.backend.masterdata.unit.UnitMapper;

public class RecipeIngredientMapper {

    private RecipeIngredientMapper() {
    }

    public static RecipeIngredient map(ApiProtocol.RecipeIngredientDTO dto) {
        RecipeIngredient recipeIngredient = new RecipeIngredient();
        dto.id().map(UUID::fromString).ifPresent(recipeIngredient::setId);
        recipeIngredient.setIngredient(IngredientMapper.map(dto.ingredient()));
        recipeIngredient.setQuantity(dto.quantity());
        recipeIngredient.setUnit(UnitMapper.map(dto.unit()));
        recipeIngredient.setCost(dto.cost());
        return recipeIngredient;
    }

    public static ApiProtocol.RecipeIngredientDTO map(RecipeIngredient recipeIngredient) {
        return new ApiProtocol.RecipeIngredientDTO(
                Optional.of(recipeIngredient.getId().toString()),
                IngredientMapper.map(recipeIngredient.getIngredient()),
                recipeIngredient.getQuantity(),
                UnitMapper.map(recipeIngredient.getUnit()),
                recipeIngredient.getCost()
        );
    }
}
