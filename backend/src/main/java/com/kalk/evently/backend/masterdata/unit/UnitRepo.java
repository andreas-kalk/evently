package com.kalk.evently.backend.masterdata.unit;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing Unit entities.
 */
@Repository
public interface UnitRepo extends JpaRepository<Unit, UUID> {

}
