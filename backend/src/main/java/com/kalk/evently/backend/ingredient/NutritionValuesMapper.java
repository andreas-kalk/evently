package com.kalk.evently.backend.ingredient;

import com.kalk.evently.backend.dto.ApiProtocol;

public class NutritionValuesMapper {

    private NutritionValuesMapper() {
    }

    public static NutritionValues map(ApiProtocol.NutritionValuesDTO dto) {
        NutritionValues nutritionValues = new NutritionValues();
        nutritionValues.setEnergy(dto.energy());
        nutritionValues.setProtein(dto.protein());
        nutritionValues.setCarbohydrates(dto.carbohydrates());
        nutritionValues.setFat(dto.fat());
        nutritionValues.setFiber(dto.fiber());
        nutritionValues.setSugar(dto.sugar());
        nutritionValues.setSalt(dto.salt());
        nutritionValues.setSaturatedFat(dto.saturatedFat());
        return nutritionValues;
    }

    public static ApiProtocol.NutritionValuesDTO map(NutritionValues nutritionValues) {
        if (nutritionValues == null) {
            return null;
        }
        return new ApiProtocol.NutritionValuesDTO(nutritionValues.getEnergy(), nutritionValues.getProtein(), nutritionValues.getCarbohydrates(),
                nutritionValues.getFat(), nutritionValues.getFiber(), nutritionValues.getSugar(), nutritionValues.getSalt(), nutritionValues.getSaturatedFat());
    }
}
