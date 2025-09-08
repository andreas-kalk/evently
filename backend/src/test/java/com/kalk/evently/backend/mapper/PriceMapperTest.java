package com.kalk.evently.backend.mapper;

import static com.kalk.evently.backend.mapper.ArbitraryProvider.priceDTO;

import com.kalk.evently.backend.dto.ApiProtocol;
import net.jqwik.api.Arbitrary;
import net.jqwik.api.ForAll;
import net.jqwik.api.Property;
import net.jqwik.api.Provide;
import org.junit.jupiter.api.Assertions;

class PriceMapperTest {

    @Property
    void testConversion(@ForAll("priceDTOs") ApiProtocol.PriceDTO dto) {
        var product = PriceMapper.mapProduct(dto);
        var mappedProductDto = PriceMapper.map(product);

        Assertions.assertEquals(dto, mappedProductDto);

        var productOption = PriceMapper.mapProductOption(dto);
        var mappedProductOptionDto = PriceMapper.map(productOption);

        Assertions.assertEquals(dto, mappedProductOptionDto);
    }

    @Provide
    Arbitrary<ApiProtocol.PriceDTO> priceDTOs() {
        return priceDTO();
    }
}