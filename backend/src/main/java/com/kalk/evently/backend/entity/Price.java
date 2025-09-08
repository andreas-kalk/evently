package com.kalk.evently.backend.entity;

import java.math.BigDecimal;
import java.util.UUID;

public interface Price {

    UUID getId();

    void setId(UUID id);

    PriceType getPriceType();

    void setPriceType(PriceType priceType);

    BigDecimal getPrice();

    void setPrice(BigDecimal price);

    boolean isDefaultPrice();

    void setDefaultPrice(boolean isDefault);
}
