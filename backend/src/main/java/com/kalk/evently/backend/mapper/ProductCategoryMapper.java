package com.kalk.evently.backend.mapper;

import java.util.Optional;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.ProductCategory;

/**
 * Mapper for ProductCategory entity and ProductCategoryDTO.
 */
public class ProductCategoryMapper {

    private ProductCategoryMapper() {
    }

    /**
     * Maps a ProductCategoryDTO to a ProductCategory entity.
     *
     * @param dto the ProductCategoryDTO
     * @return the corresponding ProductCategory entity
     */
    public static ProductCategory map(ApiProtocol.ProductCategoryDTO dto) {
        ProductCategory category = new ProductCategory();
        dto.id().ifPresent(id -> category.setId(java.util.UUID.fromString(id)));
        category.setName(dto.name());
        return category;
    }

    /**
     * Maps a ProductCategory entity to a ProductCategoryDTO.
     *
     * @param category the ProductCategory entity
     * @return the corresponding ProductCategoryDTO
     */
    public static ApiProtocol.ProductCategoryDTO map(ProductCategory category) {
        return new ApiProtocol.ProductCategoryDTO(
                Optional.of(category.getId().toString()),
                category.getName()
        );
    }
}
