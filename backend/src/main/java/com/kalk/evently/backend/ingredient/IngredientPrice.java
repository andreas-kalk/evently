package com.kalk.evently.backend.ingredient;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Objects;
import java.util.UUID;

import com.kalk.evently.backend.masterdata.unit.Unit;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.UuidGenerator;

@Entity
@Table(name = "ingredient_price")
@NoArgsConstructor
@Getter
@Setter
public class IngredientPrice {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ingredient_id", nullable = false)
    private Ingredient ingredient;

    @Column(name = "price", nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(name = "quantity", precision = 10, scale = 2)
    private BigDecimal quantity;

    @Column(name = "price_per_kilo", precision = 10, scale = 2)
    private BigDecimal pricePerKilo;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "unit_id", nullable = false)
    private Unit unit;

    @Column(name = "last_updated", nullable = false)
    private LocalDate lastUpdated;

    @Column(name = "provider", length = 100)
    private String provider;

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass())
            return false;
        IngredientPrice that = (IngredientPrice) o;
        return Objects.equals(id, that.id) && Objects.equals(ingredient.getId(), that.ingredient.getId()) && Objects.equals(price, that.price)
                && Objects.equals(quantity, that.quantity) && Objects.equals(pricePerKilo, that.pricePerKilo) && Objects.equals(unit,
                that.unit) && Objects.equals(lastUpdated, that.lastUpdated) && Objects.equals(provider, that.provider);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, ingredient.getId(), price, quantity, pricePerKilo, unit, lastUpdated, provider);
    }

    @Override
    public String toString() {
        return "IngredientPrice{" +
                "id=" + id +
                ", ingredient=" + ingredient.getId() +
                ", price=" + price +
                ", quantity=" + quantity +
                ", pricePerKilo=" + pricePerKilo +
                ", unit=" + unit +
                ", lastUpdated=" + lastUpdated +
                ", provider='" + provider + '\'' +
                '}';
    }
}
