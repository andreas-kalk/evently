package com.kalk.evently.backend.entity;

import java.util.Collection;
import java.util.UUID;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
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
@Table(name = "product_option")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class ProductOption {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @OneToMany(mappedBy = "productOption", cascade = CascadeType.ALL)
    private Collection<ProductOptionPrice> prices;

    @Column(name = "description", length = 500, nullable = false)
    private String description;

    @Column(name = "required")
    private boolean required;

    public void setPrices(Collection<ProductOptionPrice> prices) {
        prices.forEach(price -> price.setProductOption(this));
        this.prices = prices;
    }
}
