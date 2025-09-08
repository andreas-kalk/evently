package com.kalk.evently.backend.mapper;

import static com.kalk.evently.backend.mapper.ArbitraryProvider.imageDTO;

import com.kalk.evently.backend.dto.ApiProtocol;
import net.jqwik.api.Arbitrary;
import net.jqwik.api.ForAll;
import net.jqwik.api.Property;
import net.jqwik.api.Provide;
import org.junit.jupiter.api.Assertions;

class ProductImageMapperTest {

    @Property
    void testConversion(@ForAll("imageDTOs") ApiProtocol.ProductImageDTO dto) {
        var entity = ProductImageMapper.map(dto);
        var mappedDto = ProductImageMapper.map(entity);

        Assertions.assertEquals(dto, mappedDto);
    }

    @Provide
    Arbitrary<ApiProtocol.ProductImageDTO> imageDTOs() {
        return imageDTO();
    }
}