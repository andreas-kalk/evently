package com.kalk.evently.backend.ingredient;

import java.util.Collection;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing ingredient entities.
 */
@Repository
public interface IngredientRepo extends JpaRepository<Ingredient, UUID> {

    @Query("SELECT i FROM Ingredient i WHERE i.category.id = :categoryId")
    Collection<Ingredient> findByCategoryId(UUID categoryId);
}
