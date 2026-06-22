package com.kalk.evently.backend.recipe;

import java.math.BigDecimal;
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
@Table(name = "recipe_subrecipe")
@NoArgsConstructor
@Getter
@Setter
public class SubRecipe {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id", nullable = false)
    private Recipe parent;

    @ManyToOne
    @JoinColumn(name = "recipe_id", nullable = false)
    private Recipe child;

    @Column(name = "quantity", nullable = false)
    private BigDecimal quantity;

    @ManyToOne
    @JoinColumn(name = "unit_id", nullable = false)
    private Unit unit;

    @Column(name = "cost")
    private BigDecimal cost;

    private UUID getParentId() {
        return parent != null ? parent.getId() : null;
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass())
            return false;
        SubRecipe subRecipe = (SubRecipe) o;
        return Objects.equals(id, subRecipe.id) && Objects.equals(getParentId(), subRecipe.getParentId()) && Objects.equals(child, subRecipe.child)
                && Objects.equals(quantity, subRecipe.quantity) && Objects.equals(unit, subRecipe.unit) && Objects.equals(cost,
                subRecipe.cost);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, getParentId(), child, quantity, unit, cost);
    }

    @Override
    public String toString() {
        return "SubRecipe{" +
                "id=" + id +
                ", parent=" + getParentId() +
                ", child=" + child +
                ", quantity=" + quantity +
                ", unit=" + unit +
                ", cost=" + cost +
                '}';
    }
}
