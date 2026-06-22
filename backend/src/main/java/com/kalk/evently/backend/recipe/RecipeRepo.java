package com.kalk.evently.backend.recipe;

import java.util.Collection;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing {@link Recipe} entities.
 */
@Repository
public interface RecipeRepo extends JpaRepository<Recipe, UUID> {

    @Query("SELECT r FROM Recipe r WHERE r.category.id = :categoryId")
    Collection<Recipe> findByCategoryId(UUID categoryId);
}
