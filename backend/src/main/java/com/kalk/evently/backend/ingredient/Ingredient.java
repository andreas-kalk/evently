package com.kalk.evently.backend.ingredient;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.Set;
import java.util.UUID;

import com.kalk.evently.backend.masterdata.additive.Additive;
import com.kalk.evently.backend.masterdata.allergen.Allergen;
import com.kalk.evently.backend.masterdata.categories.IngredientCategory;
import com.kalk.evently.backend.masterdata.unit.Unit;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.PrimaryKeyJoinColumn;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.UuidGenerator;

@Entity
@Table(name = "ingredient")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class Ingredient {

    @Id
    @UuidGenerator
    private UUID id;

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private IngredientCategory category;

    @Column(name = "bio")
    private boolean bio;

    @Column(name = "quantity", nullable = false)
    private Integer quantity;

    @Column(name = "active", nullable = false)
    private boolean active;

    @Column(name = "created", nullable = false)
    private LocalDateTime created;

    @Column(name = "updated", nullable = false)
    private LocalDateTime updated;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "unit_id", nullable = false)
    private Unit unit;

    @OneToMany(mappedBy = "ingredient", cascade = CascadeType.ALL)
    private Collection<IngredientPrice> prices;

    @OneToOne
    @PrimaryKeyJoinColumn
    private NutritionValues nutritionValues;

    @ManyToMany
    @JoinTable(
            name = "ingredient_allergen",
            joinColumns = @JoinColumn(name = "ingredient_id"),
            inverseJoinColumns = @JoinColumn(name = "allergen_code")
    )
    private Set<Allergen> allergens;

    @ManyToMany
    @JoinTable(
            name = "ingredient_additive",
            joinColumns = @JoinColumn(name = "ingredient_id"),
            inverseJoinColumns = @JoinColumn(name = "additive_code")
    )
    private Set<Additive> additives;

    public void setPrices(Collection<IngredientPrice> prices) {
        prices.forEach(price -> price.setIngredient(this));
        this.prices = prices;
    }
}
