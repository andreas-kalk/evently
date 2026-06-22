package com.kalk.evently.backend.masterdata.unit;

import java.util.Optional;

import com.kalk.evently.backend.dto.ApiProtocol;

/**
 * Mapper class for converting between Unit entity and UnitDTO.
 */
public class UnitMapper {

    private UnitMapper() {
    }

    /**
     * Maps a UnitDTO to a Unit entity.
     *
     * @param dto the UnitDTO to map
     * @return the corresponding Unit entity
     */
    public static Unit map(ApiProtocol.UnitDTO dto) {
        Unit unit = new Unit();
        dto.id().ifPresent(id -> unit.setId(java.util.UUID.fromString(id)));
        unit.setName(dto.name());
        unit.setShortName(dto.shortName());
        return unit;
    }

    /**
     * Maps a Unit entity to a UnitDTO.
     *
     * @param unit the Unit entity to map
     * @return the corresponding UnitDTO
     */
    public static ApiProtocol.UnitDTO map(Unit unit) {
        return new ApiProtocol.UnitDTO(
                Optional.ofNullable(unit.getId()).map(java.util.UUID::toString),
                unit.getShortName(),
                unit.getName()
        );
    }
}
