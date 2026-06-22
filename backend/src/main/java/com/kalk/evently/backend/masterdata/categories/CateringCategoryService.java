package com.kalk.evently.backend.masterdata.categories;

import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import org.springframework.stereotype.Service;

/**
 * Service class for managing CateringCategory entities.
 */
@Service
class CateringCategoryService extends BaseService<UUID, CateringCategory> {

    CateringCategoryService(CateringCategoryRepo repo) {
        super(repo);
    }
}
