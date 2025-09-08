package com.kalk.evently.backend.repo;

import java.util.Collection;
import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing Product entities.
 */
@Repository
public interface ProductRepo extends JpaRepository<Product, UUID> {

    /**
     * Finds products by their category ID.
     *
     * @param categoryId the ID of the category
     * @return a collection of products belonging to the specified category
     */
    @Query("SELECT p FROM Product p WHERE p.category.id = :categoryId")
    Collection<Product> findByCategoryId(UUID categoryId);

    /**
     * Finds a product by its unique key.
     *
     * @param key the unique key of the product
     * @return an Optional containing the product if found, or empty if not found
     */
    @Query("SELECT p FROM Product p WHERE p.key = :key")
    Optional<Product> findByKey(String key);
}
