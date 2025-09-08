package com.kalk.evently.backend.mapper;

import static com.kalk.evently.backend.mapper.ArbitraryProvider.bool;
import static com.kalk.evently.backend.mapper.ArbitraryProvider.categoryDTO;
import static com.kalk.evently.backend.mapper.ArbitraryProvider.featureDTO;
import static com.kalk.evently.backend.mapper.ArbitraryProvider.id;
import static com.kalk.evently.backend.mapper.ArbitraryProvider.imageDTO;
import static com.kalk.evently.backend.mapper.ArbitraryProvider.noteDTO;
import static com.kalk.evently.backend.mapper.ArbitraryProvider.optionsDTO;
import static com.kalk.evently.backend.mapper.ArbitraryProvider.productMetadataDTO;
import static com.kalk.evently.backend.mapper.ArbitraryProvider.productPriceDTO;
import static com.kalk.evently.backend.mapper.ArbitraryProvider.text;

import com.kalk.evently.backend.dto.ApiProtocol;
import net.jqwik.api.Arbitrary;
import net.jqwik.api.Combinators;
import net.jqwik.api.ForAll;
import net.jqwik.api.Property;
import net.jqwik.api.Provide;
import org.junit.jupiter.api.Assertions;

class ProductMapperTest {

    @Property
    void testConversion(@ForAll("productDTOs") ApiProtocol.ProductDTO dto) {
        var entity = ProductMapper.map(dto);
        var mappedDto = ProductMapper.map(entity);

        Assertions.assertEquals(dto, mappedDto);
    }

    @Provide
    private Arbitrary<ApiProtocol.ProductDTO> productDTOs() {
        return Combinators.combine(
                        id(),
                        text(70),
                        text(50),
                        text(100),
                        text(5000),
                        bool(),
                        text(255)
                )
                .flatAs((id, key, name, shortText, description, available, imageName) -> Combinators.combine(
                        categoryDTO(),
                        featureDTO().list().ofMinSize(0).ofMaxSize(5),
                        optionsDTO().list().ofMinSize(0).ofMaxSize(5),
                        imageDTO().list().ofMinSize(0).ofMaxSize(10),
                        noteDTO().list().ofMinSize(0).ofMaxSize(5),
                        productPriceDTO().list().ofMinSize(1).ofMaxSize(3),
                        productMetadataDTO()
                ).as((category, features, options, images, notes, prices, metadata) ->
                        {
                            Assertions.assertNotNull(id);
                            return new ApiProtocol.ProductDTO(
                                    id, // id
                                    key,
                                    name, // text(50)
                                    shortText, // text(100)
                                    description, // text(5000)
                                    available, // bool
                                    imageName, // text(255)
                                    category, // categoryDTO
                                    features, // featureDTO list
                                    options,
                                    images,
                                    notes,
                                    prices,
                                    metadata
                            );
                        }
                ));
    }
}