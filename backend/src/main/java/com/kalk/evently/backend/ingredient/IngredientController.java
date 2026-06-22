package com.kalk.evently.backend.ingredient;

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
@RequestMapping(value = "/ingredients")
public class IngredientController {

    private final IngredientService ingredientService;

    @GetMapping(path = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.IngredientDTO> getIngredient(@PathVariable(value = "id") String id) {
        if (Objects.nonNull(id) && !id.isEmpty()) {
            return ingredientService.getElement(UUID.fromString(id))
                    .map(IngredientMapper::map)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.IngredientDTO>> getIngredients(@RequestParam(value = "category", required = false) String categoryId) {
        if (categoryId == null || categoryId.isBlank()) {
            return ResponseEntity.ok(ingredientService.getElements().stream()
                    .map(IngredientMapper::map)
                    .toList());
        }

        return ResponseEntity.ok(ingredientService.getByCategory(categoryId).stream()
                .map(IngredientMapper::map)
                .toList());
    }

    @DeleteMapping(path = "/{ingredientId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> deleteIngredient(@PathVariable(value = "ingredientId") String ingredientId) {
        ingredientService.deleteElement(UUID.fromString(ingredientId));
        return ResponseEntity.ok().build();
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.IngredientDTO> createIngredient(@RequestBody ApiProtocol.IngredientDTO dto) {
        Ingredient newIngredient = ingredientService.saveElement(IngredientMapper.map(dto));
        return ResponseEntity.ok(IngredientMapper.map(newIngredient));
    }
}
