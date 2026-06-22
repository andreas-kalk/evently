package com.kalk.evently.backend.recipe;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import org.springframework.stereotype.Service;

/**
 * Service class for managing {@link Recipe} entities.
 */
@Service
public class RecipeService extends BaseService<UUID, Recipe> {

    private final RecipeRepo repo;

    public RecipeService(RecipeRepo repo) {
        super(repo);
        this.repo = repo;
    }

    public Collection<Recipe> getByCategory(String id) {
        return repo.findByCategoryId(UUID.fromString(id));
    }

    @Override
    public Recipe saveElement(Recipe element) {
        if (element.getId() == null) {
            element.setCreatedAt(LocalDateTime.now());
        }
        element.setUpdatedAt(LocalDateTime.now());
        return super.saveElement(element);
    }
}
