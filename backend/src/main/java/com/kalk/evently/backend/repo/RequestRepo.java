package com.kalk.evently.backend.repo;

import java.util.UUID;

import com.kalk.evently.backend.entity.Request;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing Request entities.
 */
@Repository
public interface RequestRepo extends JpaRepository<Request, UUID> {

}
