package com.kalk.evently.backend.recipe;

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
@Table(name = "recipe_portion")
@NoArgsConstructor
@Getter
@Setter
public class RecipePortion {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recipe_id", nullable = false)
    private Recipe recipe;

    @Column(name = "quantity", nullable = false)
    private Integer quantity;

    @ManyToOne
    @JoinColumn(name = "unit_id", nullable = false)
    private Unit unit;

    private UUID getRecipeId() {
        return recipe != null ? recipe.getId() : null;
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass())
            return false;
        RecipePortion that = (RecipePortion) o;
        return Objects.equals(id, that.id) && Objects.equals(getRecipeId(), that.getRecipeId()) && Objects.equals(quantity, that.quantity)
                && Objects.equals(unit, that.unit);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, getRecipeId(), quantity, unit);
    }

    @Override
    public String toString() {
        return "RecipePortion{" +
                "id=" + id +
                ", recipe=" + getRecipeId() +
                ", quantity=" + quantity +
                ", unit=" + unit +
                '}';
    }
}
