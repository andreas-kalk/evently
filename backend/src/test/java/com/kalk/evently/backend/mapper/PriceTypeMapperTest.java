package com.kalk.evently.backend.mapper;

import static com.kalk.evently.backend.mapper.ArbitraryProvider.priceTypeDTO;

import com.kalk.evently.backend.dto.ApiProtocol;
import net.jqwik.api.Arbitrary;
import net.jqwik.api.ForAll;
import net.jqwik.api.Property;
import net.jqwik.api.Provide;
import org.junit.jupiter.api.Assertions;

class PriceTypeMapperTest {

    @Property
    void testConversion(@ForAll("priceTypeDTOs") ApiProtocol.PriceTypeDTO dto) {
        var entity = PriceTypeMapper.map(dto);
        var mappedDto = PriceTypeMapper.map(entity);

        Assertions.assertEquals(dto, mappedDto);
    }

    @Provide
    Arbitrary<ApiProtocol.PriceTypeDTO> priceTypeDTOs() {
        return priceTypeDTO();
    }
}