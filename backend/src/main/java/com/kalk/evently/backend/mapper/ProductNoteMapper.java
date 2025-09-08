package com.kalk.evently.backend.mapper;

import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.ProductNote;
import com.kalk.evently.backend.enums.NoteType;

/**
 * Mapper class for converting between ProductNote entity and ProductNoteDTO.
 */
class ProductNoteMapper {

    private ProductNoteMapper() {
    }

    /**
     * Maps a ProductNote entity to a ProductNoteDTO.
     *
     * @param productNote the ProductNote entity
     * @return the corresponding ProductNoteDTO
     */
    static ApiProtocol.ProductNoteDTO map(ProductNote productNote) {
        return new ApiProtocol.ProductNoteDTO(
                Optional.ofNullable(productNote.getId()).map(UUID::toString),
                productNote.getType().name(),
                productNote.getTitle(),
                productNote.getNote(),
                productNote.getIndex()
        );
    }

    /**
     * Maps a ProductNoteDTO to a ProductNote entity.
     *
     * @param dto the ProductNoteDTO
     * @return the corresponding ProductNote entity
     */
    static ProductNote map(ApiProtocol.ProductNoteDTO dto) {
        ProductNote productNote = new ProductNote();
        dto.id().ifPresent(id -> productNote.setId(UUID.fromString(id)));
        productNote.setType(NoteType.valueOf(dto.type()));
        productNote.setTitle(dto.title());
        productNote.setNote(dto.note());
        productNote.setIndex(dto.index());
        return productNote;
    }
}
