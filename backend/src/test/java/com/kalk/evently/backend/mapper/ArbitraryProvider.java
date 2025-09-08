package com.kalk.evently.backend.mapper;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.enums.NoteType;
import net.jqwik.api.Arbitraries;
import net.jqwik.api.Arbitrary;
import net.jqwik.api.Combinators;

public class ArbitraryProvider {

    private ArbitraryProvider() {

    }

    public static Arbitrary<Optional<String>> id() {
        return Arbitraries.strings()
                .withCharRange('a', 'f')
                .ofLength(32)
                .map(s -> Optional.of(UUID.nameUUIDFromBytes(s.getBytes()).toString()));
    }

    public static Arbitrary<String> text(int maxLength) {
        return Arbitraries.strings().alpha().ofMinLength(1).ofMaxLength(maxLength);
    }

    public static Arbitrary<Integer> number(int min, int max) {
        return Arbitraries.integers().between(min, max);
    }

    public static Arbitrary<Double> number(double min, double max) {
        return Arbitraries.doubles().between(min, max);
    }

    public static Arbitrary<Boolean> bool() {
        return Arbitraries.of(true, false);
    }

    public static Arbitrary<ApiProtocol.ProductFeatureDTO> featureDTO() {
        return Combinators.combine(id(), text(50))
                .as(ApiProtocol.ProductFeatureDTO::new);
    }

    public static Arbitrary<ApiProtocol.PriceTypeDTO> priceTypeDTO() {
        return Combinators.combine(id(), text(50), text(15))
                .as(ApiProtocol.PriceTypeDTO::new);
    }

    public static Arbitrary<ApiProtocol.ProductCategoryDTO> categoryDTO() {
        return Combinators.combine(id(), text(50))
                .as(ApiProtocol.ProductCategoryDTO::new);
    }

    public static Arbitrary<ApiProtocol.ProductImageDTO> imageDTO() {
        return Combinators.combine(id(), text(255), number(0, 1000))
                .as(ApiProtocol.ProductImageDTO::new);
    }

    public static Arbitrary<ApiProtocol.ProductNoteDTO> noteDTO() {
        Arbitrary<String> noteTypes = Arbitraries.of(NoteType.class).map(NoteType::name);

        return Combinators.combine(id(), noteTypes, text(50), text(500), number(0, 10))
                .as(ApiProtocol.ProductNoteDTO::new);
    }

    public static Arbitrary<ApiProtocol.ProductMetadataDTO> productMetadataDTO() {
        return Combinators.combine(text(70), text(255), text(255), text(255), text(255))
                .as(ApiProtocol.ProductMetadataDTO::new);
    }

    public static Arbitrary<ApiProtocol.PriceDTO> productPriceDTO() {
        return Combinators.combine(id(), number(0.01d, 999.99d), priceTypeDTO(), bool())
                .as(ApiProtocol.PriceDTO::new);
    }

    public static Arbitrary<ApiProtocol.ProductOptionDTO> optionsDTO() {
        Arbitrary<List<ApiProtocol.PriceDTO>> prices = priceDTO().list().ofMinSize(1).ofMaxSize(10);

        return Combinators.combine(id(), text(100), text(500), bool(), prices)
                .as(ApiProtocol.ProductOptionDTO::new);
    }

    public static Arbitrary<ApiProtocol.PriceDTO> priceDTO() {
        return Combinators.combine(id(), number(0.01d, 999.99d), priceTypeDTO(), bool())
                .as(ApiProtocol.PriceDTO::new);
    }
}
