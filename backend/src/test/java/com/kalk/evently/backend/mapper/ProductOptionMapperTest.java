package com.kalk.evently.backend.mapper;

import static com.kalk.evently.backend.mapper.ArbitraryProvider.optionsDTO;

import com.kalk.evently.backend.dto.ApiProtocol;
import net.jqwik.api.Arbitrary;
import net.jqwik.api.ForAll;
import net.jqwik.api.Property;
import net.jqwik.api.Provide;
import org.junit.jupiter.api.Assertions;

class ProductOptionMapperTest {

    @Property
    void testConversion(@ForAll("optionsDTOs") ApiProtocol.ProductOptionDTO dto) {
        var entity = ProductOptionMapper.map(dto);
        var mappedDto = ProductOptionMapper.map(entity);

        Assertions.assertEquals(dto, mappedDto);
    }

    @Provide
    Arbitrary<ApiProtocol.ProductOptionDTO> optionsDTOs() {
        return optionsDTO();
    }
}