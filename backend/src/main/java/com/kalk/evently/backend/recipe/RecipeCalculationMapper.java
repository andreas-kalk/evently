package com.kalk.evently.backend.recipe;

import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.masterdata.unit.UnitMapper;

public class RecipeCalculationMapper {

    private RecipeCalculationMapper() {
    }

    public static RecipeCalculation map(ApiProtocol.RecipeCalculationDTO dto) {
        RecipeCalculation calculation = new RecipeCalculation();
        dto.id().map(UUID::fromString).ifPresent(calculation::setId);
        calculation.setLabel(dto.label());
        calculation.setPortionSize(dto.portionSize());
        calculation.setPortionUnit(UnitMapper.map(dto.portionUnit()));
        calculation.setPortionsCount(dto.portionsCount());
        calculation.setCostOfGoods(dto.costOfGoods());
        calculation.setSellingPrice(dto.sellingPrice());
        calculation.setGrossMargin(dto.grossMargin());
        calculation.setGrossMarginPercent(dto.grossMarginPercent());
        calculation.setFixedCosts(dto.fixedCosts());
        calculation.setContributionMargin(dto.contributionMargin());
        calculation.setNetMargin(dto.netMargin());
        calculation.setNetMarginPercent(dto.netMarginPercent());
        return calculation;
    }

    public static ApiProtocol.RecipeCalculationDTO map(RecipeCalculation recipeCalculation) {
        return new ApiProtocol.RecipeCalculationDTO(
                Optional.of(recipeCalculation.getId().toString()),
                recipeCalculation.getLabel(),
                recipeCalculation.getPortionSize(),
                UnitMapper.map(recipeCalculation.getPortionUnit()),
                recipeCalculation.getPortionsCount(),
                recipeCalculation.getCostOfGoods(),
                recipeCalculation.getSellingPrice(),
                recipeCalculation.getGrossMargin(),
                recipeCalculation.getGrossMarginPercent(),
                recipeCalculation.getFixedCosts(),
                recipeCalculation.getContributionMargin(),
                recipeCalculation.getNetMargin(),
                recipeCalculation.getNetMarginPercent());
    }
}
