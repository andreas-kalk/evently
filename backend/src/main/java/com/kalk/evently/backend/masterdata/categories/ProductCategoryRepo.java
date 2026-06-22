package com.kalk.evently.backend.masterdata.categories;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing {@link ProductCategory} entities.
 */
@Repository
interface ProductCategoryRepo extends JpaRepository<ProductCategory, UUID> {

}
