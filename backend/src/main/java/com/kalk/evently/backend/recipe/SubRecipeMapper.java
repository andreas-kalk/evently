package com.kalk.evently.backend.recipe;

import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.masterdata.unit.UnitMapper;

public class SubRecipeMapper {

    private SubRecipeMapper() {
    }

    public static SubRecipe map(ApiProtocol.SubRecipeDTO dto) {
        SubRecipe subRecipe = new SubRecipe();
        dto.id().map(UUID::fromString).ifPresent(subRecipe::setId);
        subRecipe.setChild(RecipeMapper.map(dto.recipe()));
        subRecipe.setQuantity(dto.quantity());
        subRecipe.setUnit(UnitMapper.map(dto.unit()));
        return subRecipe;
    }

    public static ApiProtocol.SubRecipeDTO map(SubRecipe subRecipe) {
        return new ApiProtocol.SubRecipeDTO(
                Optional.of(subRecipe.getId().toString()),
                RecipeMapper.map(subRecipe.getChild()),
                subRecipe.getQuantity(),
                UnitMapper.map(subRecipe.getUnit()),
                subRecipe.getCost()
        );
    }
}
