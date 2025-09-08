package com.kalk.evently.backend.repo;

import java.util.UUID;

import com.kalk.evently.backend.entity.ProductCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing ProductCategory entities.
 */
@Repository
public interface ProductCategoryRepo extends JpaRepository<ProductCategory, UUID> {

}
