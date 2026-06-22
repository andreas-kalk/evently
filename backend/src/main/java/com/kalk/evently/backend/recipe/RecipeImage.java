package com.kalk.evently.backend.recipe;

import java.util.Objects;
import java.util.UUID;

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
@Table(name = "recipe_image")
@NoArgsConstructor
@Getter
@Setter
public class RecipeImage {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recipe_id", nullable = false)
    private Recipe recipe;

    @Column(name = "image_name", length = 100, nullable = false)
    private String imageName;

    @Column(name = "position", nullable = false)
    private Integer position;

    private UUID getRecipeId() {
        return recipe != null ? recipe.getId() : null;
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass())
            return false;
        RecipeImage that = (RecipeImage) o;
        return Objects.equals(id, that.id) && Objects.equals(getRecipeId(), that.getRecipeId()) && Objects.equals(imageName, that.imageName)
                && Objects.equals(position, that.position);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, getRecipeId(), imageName, position);
    }

    @Override
    public String toString() {
        return "RecipeImage{" +
                "id=" + id +
                ", recipe=" + getRecipeId() +
                ", imageName='" + imageName + '\'' +
                ", position=" + position +
                '}';
    }
}
