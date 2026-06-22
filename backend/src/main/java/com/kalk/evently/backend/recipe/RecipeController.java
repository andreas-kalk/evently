package com.kalk.evently.backend.recipe;

import java.util.Collection;
import java.util.Objects;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST controller for managing ingredient related entities.
 */
@Slf4j
@AllArgsConstructor
@RestController
@RequestMapping(value = "/recipes")
public class RecipeController {

    private final RecipeService recipeService;

    @GetMapping(path = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.RecipeDTO> getRecipe(@PathVariable(value = "id") String id) {
        if (Objects.nonNull(id) && !id.isEmpty()) {
            return recipeService.getElement(UUID.fromString(id))
                    .map(RecipeMapper::map)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.RecipeDTO>> getRecipes(@RequestParam(value = "category", required = false) String categoryId) {
        if (categoryId == null || categoryId.isBlank()) {
            return ResponseEntity.ok(recipeService.getElements().stream()
                    .map(RecipeMapper::map)
                    .toList());
        }

        return ResponseEntity.ok(recipeService.getByCategory(categoryId).stream()
                .map(RecipeMapper::map)
                .toList());
    }

    @DeleteMapping(path = "/{recipeId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> deleteRecipe(@PathVariable(value = "recipeId") String recipeId) {
        recipeService.deleteElement(UUID.fromString(recipeId));
        return ResponseEntity.ok().build();
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.RecipeDTO> createRecipe(@RequestBody ApiProtocol.RecipeDTO dto) {
        Recipe newIngredient = recipeService.saveElement(RecipeMapper.map(dto));
        return ResponseEntity.ok(RecipeMapper.map(newIngredient));
    }
}
