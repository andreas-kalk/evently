package com.kalk.evently.backend.service;

import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import com.kalk.evently.backend.entity.Message;
import com.kalk.evently.backend.repo.MessageRepo;
import org.springframework.stereotype.Service;

/**
 * Service class for managing Message entities.
 */
@Service
public class MessageService extends BaseService<UUID, Message> {

    public MessageService(MessageRepo repo) {
        super(repo);
    }
}
