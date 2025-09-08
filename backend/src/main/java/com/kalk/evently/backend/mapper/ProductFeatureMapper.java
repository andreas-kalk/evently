package com.kalk.evently.backend.mapper;

import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.ProductFeature;

/**
 * Mapper class for converting between ProductFeature entities and their corresponding DTOs.
 */
class ProductFeatureMapper {

    private ProductFeatureMapper() {
    }

    /**
     * Maps a ProductFeature entity to a ProductFeatureDTO.
     *
     * @param productFeature the ProductFeature entity
     * @return the corresponding ProductFeatureDTO
     */
    static ApiProtocol.ProductFeatureDTO map(ProductFeature productFeature) {
        return new ApiProtocol.ProductFeatureDTO(
                Optional.ofNullable(productFeature.getId()).map(UUID::toString),
                productFeature.getName()
        );
    }

    /**
     * Maps a ProductFeatureDTO to a ProductFeature entity.
     *
     * @param dto the ProductFeatureDTO
     * @return the corresponding ProductFeature entity
     */
    static ProductFeature map(ApiProtocol.ProductFeatureDTO dto) {
        ProductFeature productFeature = new ProductFeature();
        dto.id().ifPresent(id -> productFeature.setId(UUID.fromString(id)));
        productFeature.setName(dto.name());
        return productFeature;
    }
}
