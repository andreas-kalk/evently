package com.kalk.evently.backend.mapper;

import static com.kalk.evently.backend.mapper.ArbitraryProvider.categoryDTO;

import com.kalk.evently.backend.dto.ApiProtocol;
import net.jqwik.api.Arbitrary;
import net.jqwik.api.ForAll;
import net.jqwik.api.Property;
import net.jqwik.api.Provide;
import org.junit.jupiter.api.Assertions;

class ProductCategoryMapperTest {

    @Property
    void testConversion(@ForAll("categoryDTOs") ApiProtocol.ProductCategoryDTO dto) {
        var entity = ProductCategoryMapper.map(dto);
        var mappedDto = ProductCategoryMapper.map(entity);

        Assertions.assertEquals(dto, mappedDto);
    }

    @Provide
    Arbitrary<ApiProtocol.ProductCategoryDTO> categoryDTOs() {
        return categoryDTO();
    }
}