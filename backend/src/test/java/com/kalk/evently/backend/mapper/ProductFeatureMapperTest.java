package com.kalk.evently.backend.mapper;

import static com.kalk.evently.backend.mapper.ArbitraryProvider.featureDTO;

import com.kalk.evently.backend.dto.ApiProtocol;
import net.jqwik.api.Arbitrary;
import net.jqwik.api.ForAll;
import net.jqwik.api.Property;
import net.jqwik.api.Provide;
import org.junit.jupiter.api.Assertions;

class ProductFeatureMapperTest {

    @Property
    void testConversion(@ForAll("featureDTOs") ApiProtocol.ProductFeatureDTO dto) {
        var entity = ProductFeatureMapper.map(dto);
        var mappedDto = ProductFeatureMapper.map(entity);

        Assertions.assertEquals(dto, mappedDto);
    }

    @Provide
    Arbitrary<ApiProtocol.ProductFeatureDTO> featureDTOs() {
        return featureDTO();
    }
}