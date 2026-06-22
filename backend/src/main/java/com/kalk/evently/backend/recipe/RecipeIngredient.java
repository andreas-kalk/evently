package com.kalk.evently.backend.recipe;

import java.math.BigDecimal;
import java.util.Objects;
import java.util.UUID;

import com.kalk.evently.backend.ingredient.Ingredient;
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
@Table(name = "recipe_ingredient")
@NoArgsConstructor
@Getter
@Setter
public class RecipeIngredient {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recipe_id", nullable = false)
    private Recipe recipe;

    @ManyToOne
    @JoinColumn(name = "ingredient_id", nullable = false)
    private Ingredient ingredient;

    @Column(name = "quantity", nullable = false)
    private BigDecimal quantity;

    @ManyToOne
    @JoinColumn(name = "unit_id", nullable = false)
    private Unit unit;

    @Column(name = "cost")
    private BigDecimal cost;

    private UUID getRecipeId() {
        return recipe != null ? recipe.getId() : null;
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass())
            return false;
        RecipeIngredient that = (RecipeIngredient) o;
        return Objects.equals(id, that.id) && Objects.equals(getRecipeId(), that.getRecipeId()) && Objects.equals(ingredient, that.ingredient)
                && Objects.equals(quantity, that.quantity) && Objects.equals(unit, that.unit) && Objects.equals(cost, that.cost);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, getRecipeId(), ingredient, quantity, unit, cost);
    }

    @Override
    public String toString() {
        return "RecipeIngredient{" +
                "id=" + id +
                ", recipe=" + getRecipeId() +
                ", ingredient=" + ingredient +
                ", quantity=" + quantity +
                ", unit=" + unit +
                ", cost=" + cost +
                '}';
    }
}
