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
@Table(name = "recipe_calculation")
@NoArgsConstructor
@Getter
@Setter
public class RecipeCalculation {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recipe_id", nullable = false)
    private Recipe recipe;

    @Column(name = "label", nullable = false, length = 70)
    private String label;

    @Column(name = "portion_size", nullable = false)
    private BigDecimal portionSize;

    @ManyToOne
    @JoinColumn(name = "portion_unit_id", nullable = false)
    private Unit portionUnit;

    @Column(name = "portion_count")
    private BigDecimal portionsCount;

    @Column(name = "cost_of_goods", nullable = false)
    private BigDecimal costOfGoods;

    @Column(name = "selling_price", nullable = false)
    private BigDecimal sellingPrice;

    @Column(name = "gross_margin", nullable = false)
    private BigDecimal grossMargin;

    @Column(name = "gross_margin_percentage", nullable = false)
    private BigDecimal grossMarginPercent;

    @Column(name = "fixed_costs", nullable = false)
    private BigDecimal fixedCosts;

    @Column(name = "contribution_margin", nullable = false)
    private BigDecimal contributionMargin;

    @Column(name = "net_margin", nullable = false)
    private BigDecimal netMargin;

    @Column(name = "net_margin_percentage", nullable = false)
    private BigDecimal netMarginPercent;

    private UUID getRecipeId() {
        return recipe != null ? recipe.getId() : null;
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass())
            return false;
        RecipeCalculation that = (RecipeCalculation) o;
        return Objects.equals(id, that.id) && Objects.equals(getRecipeId(), that.getRecipeId()) && Objects.equals(label, that.label)
                && Objects.equals(portionSize, that.portionSize) && Objects.equals(portionUnit, that.portionUnit) && Objects.equals(
                portionsCount, that.portionsCount) && Objects.equals(costOfGoods, that.costOfGoods) && Objects.equals(sellingPrice,
                that.sellingPrice) && Objects.equals(grossMargin, that.grossMargin) && Objects.equals(grossMarginPercent,
                that.grossMarginPercent) && Objects.equals(fixedCosts, that.fixedCosts) && Objects.equals(contributionMargin,
                that.contributionMargin) && Objects.equals(netMargin, that.netMargin) && Objects.equals(netMarginPercent,
                that.netMarginPercent);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, getRecipeId(), label, portionSize, portionUnit, portionsCount, costOfGoods, sellingPrice, grossMargin, grossMarginPercent,
                fixedCosts,
                contributionMargin, netMargin, netMarginPercent);
    }

    @Override
    public String toString() {
        return "RecipeCalculation{" +
                "id=" + id +
                ", recipe=" + getRecipeId() +
                ", label='" + label + '\'' +
                ", portionSize=" + portionSize +
                ", portionUnit=" + portionUnit +
                ", portionsCount=" + portionsCount +
                ", costOfGoods=" + costOfGoods +
                ", sellingPrice=" + sellingPrice +
                ", grossMargin=" + grossMargin +
                ", grossMarginPercent=" + grossMarginPercent +
                ", fixedCosts=" + fixedCosts +
                ", contributionMargin=" + contributionMargin +
                ", netMargin=" + netMargin +
                ", netMarginPercent=" + netMarginPercent +
                '}';
    }
}
