package com.kalk.evently.backend.mapper;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.Price;
import com.kalk.evently.backend.entity.ProductOptionPrice;
import com.kalk.evently.backend.entity.ProductPrice;

public class PriceMapper {

    private PriceMapper() {
    }

    public static ProductOptionPrice mapProductOption(ApiProtocol.PriceDTO dto) {
        ProductOptionPrice entity = new ProductOptionPrice();
        map(entity, dto);
        return entity;
    }

    public static ProductPrice mapProduct(ApiProtocol.PriceDTO dto) {
        ProductPrice entity = new ProductPrice();
        map(entity, dto);
        return entity;
    }

    private static void map(Price entity, ApiProtocol.PriceDTO dto) {
        dto.id().ifPresent(id -> entity.setId(java.util.UUID.fromString(id)));
        entity.setPrice(BigDecimal.valueOf(dto.price()).setScale(2, RoundingMode.HALF_UP));
        entity.setPriceType(PriceTypeMapper.map(dto.priceType()));
        entity.setDefaultPrice(dto.defaultPrice());
    }

    public static ApiProtocol.PriceDTO map(Price entity) {
        return new ApiProtocol.PriceDTO(
                Optional.ofNullable(entity.getId()).map(UUID::toString),
                entity.getPrice().doubleValue(),
                PriceTypeMapper.map(entity.getPriceType()),
                entity.isDefaultPrice()
        );
    }
}
