package com.kalk.evently.backend.entity;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collection;
import java.util.UUID;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.UuidGenerator;

@Entity
@Table(name = "request_product")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class RequestProduct {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "request_id", nullable = false)
    private Request request;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(name = "quantity", nullable = false)
    private Integer quantity;

    @Column(name = "price", nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "request_product_id")
    private Collection<RequestProductOption> selectedOptions = new ArrayList<>();

    /**
     * Adds a ProductOption to the selectedOptions collection.
     *
     * @param option the ProductOption to add
     */
    public void addSelectedOption(ProductOption option) {
        selectedOptions.stream().filter(o -> o.getOption().equals(option)).findFirst()
                .ifPresentOrElse(RequestProductOption::incrementQuantity, () -> selectedOptions.add(createSelectedOption(option)));
    }

    private RequestProductOption createSelectedOption(ProductOption option) {
        RequestProductOption requestProductOption = new RequestProductOption();
        requestProductOption.setOption(option);
        requestProductOption.setQuantity(1);
        requestProductOption.setProduct(this);
        requestProductOption.setPrice(
                option.getPrices().stream().filter(ProductOptionPrice::isDefaultPrice).findFirst().map(ProductOptionPrice::getPrice).orElse(BigDecimal.ZERO));
        return requestProductOption;
    }

    public BigDecimal getTotalPrice() {
        BigDecimal optionsTotal = selectedOptions.stream()
                .map(o -> o.getPrice().multiply(BigDecimal.valueOf(o.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        return price.multiply(BigDecimal.valueOf(quantity)).add(optionsTotal);
    }
}
