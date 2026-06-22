package com.kalk.evently.backend.masterdata.unit;

import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import org.springframework.stereotype.Service;

/**
 * Service class for managing Unit entities.
 */
@Service
public class UnitService extends BaseService<UUID, Unit> {

    public UnitService(UnitRepo repo) {
        super(repo);
    }
}
