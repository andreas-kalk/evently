package com.kalk.evently.backend.masterdata.additive;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing Additive entities.
 */
@Repository
interface AdditiveRepo extends JpaRepository<Additive, String> {

}
