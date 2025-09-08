package com.kalk.evently.backend.repo;

import java.util.UUID;

import com.kalk.evently.backend.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for managing Message entities.
 */
@Repository
public interface MessageRepo extends JpaRepository<Message, UUID> {

}
