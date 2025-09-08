package com.kalk.evently.backend.mapper;

import java.util.Optional;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.PriceType;

/**
 * Mapper class for converting between PriceType entity and PriceTypeDTO.
 */
public class PriceTypeMapper {

    private PriceTypeMapper() {
    }

    /**
     * Maps a PriceTypeDTO to a PriceType entity.
     *
     * @param dto the PriceTypeDTO to map
     * @return the corresponding PriceType entity
     */
    public static PriceType map(ApiProtocol.PriceTypeDTO dto) {
        PriceType priceType = new PriceType();
        dto.id().ifPresent(id -> priceType.setId(java.util.UUID.fromString(id)));
        priceType.setName(dto.name());
        priceType.setLabel(dto.label());
        return priceType;
    }

    /**
     * Maps a PriceType entity to a PriceTypeDTO.
     *
     * @param type the PriceType entity to map
     * @return the corresponding PriceTypeDTO
     */
    public static ApiProtocol.PriceTypeDTO map(PriceType type) {
        return new ApiProtocol.PriceTypeDTO(
                Optional.ofNullable(type.getId()).map(java.util.UUID::toString),
                type.getName(),
                type.getLabel()
        );
    }
}
