package com.kalk.evently.backend.ingredient;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import org.springframework.stereotype.Service;

/**
 * Service class for managing ingredient entities.
 */
@Service
public class IngredientService extends BaseService<UUID, Ingredient> {

    private final IngredientRepo repo;

    public IngredientService(IngredientRepo repo) {
        super(repo);
        this.repo = repo;
    }

    public Collection<Ingredient> getByCategory(String categoryId) {
        return repo.findByCategoryId(UUID.fromString(categoryId));
    }

    @Override
    public Ingredient saveElement(Ingredient element) {
        element.setUpdated(LocalDateTime.now());
        return super.saveElement(element);
    }
}
