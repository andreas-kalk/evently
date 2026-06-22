package com.kalk.evently.backend.masterdata.categories;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing RecipeCategory entities.
 */
@Repository
interface RecipeCategoryRepo extends JpaRepository<RecipeCategory, UUID> {

}
