package com.kalk.evently.backend.entity;

import java.math.BigDecimal;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.UuidGenerator;

@Entity
@Table(name = "request_product_option")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class RequestProductOption {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "request_product_id", nullable = false)
    private RequestProduct product;

    @ManyToOne
    @JoinColumn(name = "option_id", nullable = false)
    private ProductOption option;

    @Column(name = "price", nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(name = "quantity", nullable = false)
    private Integer quantity;

    public void incrementQuantity() {
        ++this.quantity;
    }
}
