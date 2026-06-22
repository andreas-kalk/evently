package com.kalk.evently.backend.masterdata.categories;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing CateringCategory entities.
 */
@Repository
interface CateringCategoryRepo extends JpaRepository<CateringCategory, UUID> {

}
