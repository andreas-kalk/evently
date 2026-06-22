package com.kalk.evently.backend.recipe;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Set;
import java.util.UUID;

import com.kalk.evently.backend.masterdata.additive.Additive;
import com.kalk.evently.backend.masterdata.allergen.Allergen;
import com.kalk.evently.backend.masterdata.categories.RecipeCategory;
import com.kalk.evently.backend.masterdata.unit.Unit;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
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
@Table(name = "recipe")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class Recipe {

    @Id
    @UuidGenerator
    private UUID id;

    @Column(name = "name", nullable = false, length = 150)
    private String name;

    @Column(name = "description", length = 1000)
    private String description;

    @Column(name = "image_name", length = 100, nullable = false)
    private String imageName;

    @OneToMany(mappedBy = "recipe", cascade = CascadeType.ALL)
    private Set<RecipeImage> galleryImages;

    @Column(name = "instructions", nullable = false, length = 4000)
    private String instructions;

    @Column(name = "notes", length = 2000)
    private String notes;

    @Column(name = "total_quantity")
    private BigDecimal totalQuantity;

    @Column(name = "estimated_time")
    private Integer estimatedTime;

    @ManyToOne
    @JoinColumn(name = "base_unit_id")
    private Unit baseUnit;

    @ManyToOne
    @JoinColumn(name = "category_id", nullable = false)
    private RecipeCategory category;

    @OneToMany(mappedBy = "recipe", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<RecipeIngredient> ingredients;

    @OneToMany(mappedBy = "parent", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<SubRecipe> ingredientRecipes;

    @OneToMany(mappedBy = "recipe", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<RecipePortion> portions;

    @OneToMany(mappedBy = "recipe", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<RecipeCalculation> calculations;

    @OneToMany
    @JoinTable(
            name = "recipe_allergen",
            joinColumns = @JoinColumn(name = "recipe_id"),
            inverseJoinColumns = @JoinColumn(name = "allergen_code")
    )
    private Set<Allergen> allergens;

    @OneToMany
    @JoinTable(
            name = "recipe_additive",
            joinColumns = @JoinColumn(name = "recipe_id"),
            inverseJoinColumns = @JoinColumn(name = "additive_code")
    )
    private Set<Additive> additives;

    @Column(name = "active", nullable = false)
    private boolean active;

    @Column(name = "created", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated", nullable = false)
    private LocalDateTime updatedAt;

    public void setPortions(Set<RecipePortion> portions) {
        portions.forEach(p -> p.setRecipe(this));
        this.portions = portions;
    }

    public void setCalculations(Set<RecipeCalculation> calculations) {
        calculations.forEach(c -> c.setRecipe(this));
        this.calculations = calculations;
    }

    public void setIngredients(Set<RecipeIngredient> ingredients) {
        ingredients.forEach(ing -> ing.setRecipe(this));
        this.ingredients = ingredients;
    }

    public void setIngredientRecipes(Set<SubRecipe> ingredientRecipes) {
        ingredientRecipes.forEach(ing -> ing.setParent(this));
        this.ingredientRecipes = ingredientRecipes;
    }
}
