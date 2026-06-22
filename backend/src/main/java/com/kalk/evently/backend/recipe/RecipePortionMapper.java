package com.kalk.evently.backend.recipe;

import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.masterdata.additive.Additive;
import com.kalk.evently.backend.masterdata.unit.UnitMapper;

public class RecipePortionMapper {

    private RecipePortionMapper() {
    }

    public static RecipePortion map(ApiProtocol.RecipePortionDTO dto) {
        RecipePortion portion = new RecipePortion();
        dto.id().map(UUID::fromString).ifPresent(portion::setId);
        portion.setQuantity(dto.quantity());
        portion.setUnit(UnitMapper.map(dto.unit()));
        return portion;
    }

    public static ApiProtocol.RecipePortionDTO map(RecipePortion recipePortion) {
        return new ApiProtocol.RecipePortionDTO(
                Optional.of(recipePortion.getId().toString()),
                recipePortion.getQuantity(),
                UnitMapper.map(recipePortion.getUnit()));
    }
}
