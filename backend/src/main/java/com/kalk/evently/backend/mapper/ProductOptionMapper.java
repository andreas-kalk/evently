package com.kalk.evently.backend.mapper;

import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.ProductOption;

/**
 * Mapper class for converting between ProductOption entity and ProductOptionDTO.
 */
class ProductOptionMapper {

    private ProductOptionMapper() {

    }

    /**
     * Maps a ProductOptionDTO to a ProductOption entity.
     *
     * @param dto the ProductOptionDTO to map
     * @return the mapped ProductOption entity
     */
    static ProductOption map(ApiProtocol.ProductOptionDTO dto) {
        ProductOption entity = new ProductOption();
        dto.id().ifPresent(id -> entity.setId(java.util.UUID.fromString(id)));
        entity.setName(dto.name());
        entity.setDescription(dto.description());
        entity.setRequired(dto.required());
        entity.setPrices(dto.prices().stream()
                .map(PriceMapper::mapProductOption)
                .toList());
        return entity;
    }

    /**
     * Maps a ProductOption entity to a ProductOptionDTO.
     *
     * @param entity the ProductOption entity to map
     * @return the mapped ProductOptionDTO
     */
    static ApiProtocol.ProductOptionDTO map(ProductOption entity) {
        return new ApiProtocol.ProductOptionDTO(
                Optional.ofNullable(entity.getId()).map(UUID::toString),
                entity.getName(),
                entity.getDescription(),
                entity.isRequired(),
                entity.getPrices().stream()
                        .map(PriceMapper::map)
                        .toList()
        );
    }
}
