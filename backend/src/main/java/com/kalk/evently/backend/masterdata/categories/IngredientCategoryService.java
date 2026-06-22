package com.kalk.evently.backend.masterdata.categories;

import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import org.springframework.stereotype.Service;

/**
 * Service class for managing IngredientCategory entities.
 */
@Service
class IngredientCategoryService extends BaseService<UUID, IngredientCategory> {

    IngredientCategoryService(IngredientCategoryRepo repo) {
        super(repo);
    }
}
