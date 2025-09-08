package com.kalk.evently.backend.mapper;

import static com.kalk.evently.backend.mapper.ArbitraryProvider.noteDTO;

import com.kalk.evently.backend.dto.ApiProtocol;
import net.jqwik.api.Arbitrary;
import net.jqwik.api.ForAll;
import net.jqwik.api.Property;
import net.jqwik.api.Provide;
import org.junit.jupiter.api.Assertions;

class ProductNoteMapperTest {

    @Property
    void testConversion(@ForAll("noteDTOs") ApiProtocol.ProductNoteDTO dto) {
        var entity = ProductNoteMapper.map(dto);
        var mappedDto = ProductNoteMapper.map(entity);

        Assertions.assertEquals(dto, mappedDto);
    }

    @Provide
    Arbitrary<ApiProtocol.ProductNoteDTO> noteDTOs() {
        return noteDTO();
    }
}