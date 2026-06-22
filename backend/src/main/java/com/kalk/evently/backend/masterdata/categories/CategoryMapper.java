package com.kalk.evently.backend.masterdata.categories;

import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;

public class CategoryMapper {

    private CategoryMapper() {
    }

    public static CateringCategory mapCateringCategory(ApiProtocol.CategoryDTO dto) {
        CateringCategory category = new CateringCategory();
        dto.id().ifPresent(id -> category.setId(UUID.fromString(id)));
        category.setName(dto.name());
        category.setDescription(dto.description());
        return category;
    }

    public static RecipeCategory mapRecipeCategory(ApiProtocol.CategoryDTO dto) {
        RecipeCategory category = new RecipeCategory();
        dto.id().ifPresent(id -> category.setId(UUID.fromString(id)));
        category.setName(dto.name());
        category.setDescription(dto.description());
        return category;
    }

    public static IngredientCategory mapIngredientCategory(ApiProtocol.CategoryDTO dto) {
        IngredientCategory category = new IngredientCategory();
        dto.id().ifPresent(id -> category.setId(UUID.fromString(id)));
        category.setName(dto.name());
        category.setDescription(dto.description());
        return category;
    }

    public static ProductCategory mapProductCategory(ApiProtocol.CategoryDTO dto) {
        ProductCategory category = new ProductCategory();
        dto.id().ifPresent(id -> category.setId(UUID.fromString(id)));
        category.setName(dto.name());
        category.setDescription(dto.description());
        return category;
    }

    public static ApiProtocol.CategoryDTO map(BaseCategory category) {
        return new ApiProtocol.CategoryDTO(
                java.util.Optional.ofNullable(category.getId()).map(UUID::toString),
                category.getName(),
                category.getDescription()
        );
    }
}
