package com.kalk.evently.backend.mapper;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.ProductImage;

/**
 * Mapper class for converting between ProductImage entity and ProductImageDTO.
 */
class ProductImageMapper {

    private ProductImageMapper() {

    }

    /**
     * Maps a ProductImageDTO to a ProductImage entity.
     *
     * @param dto the ProductImageDTO to map
     * @return the mapped ProductImage entity
     */
    static ProductImage map(ApiProtocol.ProductImageDTO dto) {
        ProductImage entity = new ProductImage();
        dto.id().ifPresent(id -> entity.setId(java.util.UUID.fromString(id)));
        entity.setImageName(dto.imageName());
        entity.setPosition(dto.position());
        return entity;
    }

    /**
     * Maps a ProductImage entity to a ProductImageDTO.
     *
     * @param entity the ProductImage entity to map
     * @return the mapped ProductImageDTO
     */
    static ApiProtocol.ProductImageDTO map(ProductImage entity) {
        return new ApiProtocol.ProductImageDTO(
                java.util.Optional.ofNullable(entity.getId()).map(java.util.UUID::toString),
                entity.getImageName(),
                entity.getPosition()
        );
    }
}
