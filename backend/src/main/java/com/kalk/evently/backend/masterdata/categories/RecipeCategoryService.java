package com.kalk.evently.backend.masterdata.categories;

import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import org.springframework.stereotype.Service;

/**
 * Service class for managing RecipeCategory entities.
 */
@Service
class RecipeCategoryService extends BaseService<UUID, RecipeCategory> {

    RecipeCategoryService(RecipeCategoryRepo repo) {
        super(repo);
    }
}
