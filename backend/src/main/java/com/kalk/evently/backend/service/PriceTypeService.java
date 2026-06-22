package com.kalk.evently.backend.service;

import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import com.kalk.evently.backend.entity.PriceType;
import com.kalk.evently.backend.repo.PriceTypeRepo;
import org.springframework.stereotype.Service;

/**
 * Service class for managing PriceType entities.
 */
@Service
public class PriceTypeService extends BaseService<UUID, PriceType> {

    public PriceTypeService(PriceTypeRepo repo) {
        super(repo);
    }
}
