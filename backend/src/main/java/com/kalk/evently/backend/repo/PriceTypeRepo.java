package com.kalk.evently.backend.repo;

import java.util.UUID;

import com.kalk.evently.backend.entity.PriceType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for PriceType entities.
 */
@Repository
public interface PriceTypeRepo extends JpaRepository<PriceType, UUID> {

}
