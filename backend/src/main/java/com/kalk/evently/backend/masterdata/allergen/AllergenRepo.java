package com.kalk.evently.backend.masterdata.allergen;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing Allergen entities.
 */
@Repository
interface AllergenRepo extends JpaRepository<Allergen, String> {

}
