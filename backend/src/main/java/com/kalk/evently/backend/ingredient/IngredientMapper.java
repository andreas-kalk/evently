package com.kalk.evently.backend.ingredient;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.masterdata.additive.AdditiveMapper;
import com.kalk.evently.backend.masterdata.allergen.AllergenMapper;
import com.kalk.evently.backend.masterdata.categories.CategoryMapper;
import com.kalk.evently.backend.masterdata.unit.UnitMapper;

/**
 * Mapper class for converting between Ingredient entities and IngredientDTOs.
 */
public class IngredientMapper {

    private IngredientMapper() {
    }

    public static Ingredient map(ApiProtocol.IngredientDTO dto) {
        Ingredient ingredient = new Ingredient();
        dto.id().ifPresent(id -> ingredient.setId(UUID.fromString(id)));
        ingredient.setName(dto.name());
        ingredient.setBio(dto.bio());
        ingredient.setQuantity(dto.quantity());
        ingredient.setCategory(CategoryMapper.mapIngredientCategory(dto.category()));
        ingredient.setUnit(UnitMapper.map(dto.unit()));
        ingredient.setPrices(dto.prices().stream().map(IngredientMapper::mapPrice).toList());
        ingredient.setAllergens(dto.allergens().stream().map(AllergenMapper::map).collect(Collectors.toSet()));
        ingredient.setAdditives(dto.additives().stream().map(AdditiveMapper::map).collect(Collectors.toSet()));
        dto.nutritionValues().ifPresent(values -> ingredient.setNutritionValues(NutritionValuesMapper.map(values)));
        ingredient.setActive(dto.active());
        ingredient.setCreated(dto.created().orElse(LocalDateTime.now()));

        return ingredient;
    }

    public static ApiProtocol.IngredientDTO map(Ingredient ingredient) {
        return new ApiProtocol.IngredientDTO(
                Optional.ofNullable(ingredient.getId()).map(UUID::toString),
                ingredient.getName(),
                CategoryMapper.map(ingredient.getCategory()),
                ingredient.isBio(),
                ingredient.getQuantity(),
                UnitMapper.map(ingredient.getUnit()),
                ingredient.getPrices().stream().map(IngredientMapper::mapPrice).toList(),
                ingredient.getAllergens().stream().map(AllergenMapper::map).collect(Collectors.toSet()),
                ingredient.getAdditives().stream().map(AdditiveMapper::map).collect(Collectors.toSet()),
                Optional.ofNullable(NutritionValuesMapper.map(ingredient.getNutritionValues())),
                ingredient.isActive(),
                Optional.ofNullable(ingredient.getCreated()),
                Optional.ofNullable(ingredient.getUpdated())
        );
    }

    private static IngredientPrice mapPrice(ApiProtocol.IngredientPriceDTO dto) {
        IngredientPrice ingredientPrice = new IngredientPrice();
        dto.id().ifPresent(id -> ingredientPrice.setId(UUID.fromString(id)));
        ingredientPrice.setPrice(dto.price());
        ingredientPrice.setProvider(dto.provider());
        ingredientPrice.setLastUpdated(dto.date() == null ? LocalDate.now() : dto.date().toLocalDate());
        ingredientPrice.setQuantity(dto.quantity());
        ingredientPrice.setPricePerKilo(dto.pricePerKilo());
        ingredientPrice.setUnit(UnitMapper.map(dto.unit()));
        return ingredientPrice;
    }

    private static ApiProtocol.IngredientPriceDTO mapPrice(IngredientPrice price) {
        return new ApiProtocol.IngredientPriceDTO(
                Optional.ofNullable(price.getId()).map(UUID::toString),
                price.getPrice(),
                price.getLastUpdated().atStartOfDay(),
                price.getProvider(),
                price.getQuantity(),
                price.getPricePerKilo(),
                UnitMapper.map(price.getUnit())
        );
    }
}
