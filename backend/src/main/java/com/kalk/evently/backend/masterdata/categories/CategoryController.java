package com.kalk.evently.backend.masterdata.categories;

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
import org.springframework.web.bind.annotation.RestController;

/**
 * REST controller for managing food related entities.
 */
@Slf4j
@AllArgsConstructor
@RestController
@RequestMapping(value = "/categories")
class CategoryController {

    private final CateringCategoryService cateringCategoryService;

    private final IngredientCategoryService ingredientCategoryService;

    private final RecipeCategoryService recipeCategoryService;

    private final ProductCategoryService productCategoryService;

    @GetMapping(path = "/catering/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.CategoryDTO> getCateringCategory(@PathVariable(required = false) String id) {
        if (Objects.nonNull(id) && !id.isEmpty()) {
            return cateringCategoryService.getElement(UUID.fromString(id))
                    .map(CategoryMapper::map)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping(path = "/catering", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.CategoryDTO>> getCateringCategories() {
        return ResponseEntity.ok(cateringCategoryService.getElements().stream()
                .map(CategoryMapper::map)
                .toList());
    }

    @PostMapping(path = "/catering", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.CategoryDTO> createCateringCategory(@RequestBody ApiProtocol.CategoryDTO dto) {
        CateringCategory newElement = cateringCategoryService.saveElement(CategoryMapper.mapCateringCategory(dto));
        return ResponseEntity.ok(CategoryMapper.map(newElement));
    }

    @DeleteMapping(path = "/catering", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> deleteCateringCategory(@RequestBody ApiProtocol.CategoryDTO dto) {
        dto.id().ifPresent(id -> cateringCategoryService.deleteElement(UUID.fromString(id)));
        return ResponseEntity.ok().build();
    }

    @GetMapping(path = "/ingredient/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.CategoryDTO> getIngredientCategory(@PathVariable(required = false) String id) {
        if (Objects.nonNull(id) && !id.isEmpty()) {
            return ingredientCategoryService.getElement(UUID.fromString(id))
                    .map(CategoryMapper::map)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping(path = "/ingredient", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.CategoryDTO>> getIngredientCategories() {
        return ResponseEntity.ok(ingredientCategoryService.getElements().stream()
                .map(CategoryMapper::map)
                .toList());
    }

    @PostMapping(path = "/ingredient", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.CategoryDTO> createIngredientCategory(@RequestBody ApiProtocol.CategoryDTO dto) {
        IngredientCategory newElement = ingredientCategoryService.saveElement(CategoryMapper.mapIngredientCategory(dto));
        return ResponseEntity.ok(CategoryMapper.map(newElement));
    }

    @DeleteMapping(path = "/ingredient", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> deleteIngredientCategory(@RequestBody ApiProtocol.CategoryDTO dto) {
        dto.id().ifPresent(id -> ingredientCategoryService.deleteElement(UUID.fromString(id)));
        return ResponseEntity.ok().build();
    }

    @GetMapping(path = "/recipe/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.CategoryDTO> getRecipeCategory(@PathVariable(required = false) String id) {
        if (Objects.nonNull(id) && !id.isEmpty()) {
            return recipeCategoryService.getElement(UUID.fromString(id))
                    .map(CategoryMapper::map)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping(path = "/recipe", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.CategoryDTO>> getRecipeCategories() {
        return ResponseEntity.ok(recipeCategoryService.getElements().stream()
                .map(CategoryMapper::map)
                .toList());
    }

    @PostMapping(path = "/recipe", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.CategoryDTO> createRecipeCategory(@RequestBody ApiProtocol.CategoryDTO dto) {
        RecipeCategory newElement = recipeCategoryService.saveElement(CategoryMapper.mapRecipeCategory(dto));
        return ResponseEntity.ok(CategoryMapper.map(newElement));
    }

    @DeleteMapping(path = "/recipe", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> deleteRecipeCategory(@RequestBody ApiProtocol.CategoryDTO dto) {
        dto.id().ifPresent(id -> recipeCategoryService.deleteElement(UUID.fromString(id)));
        return ResponseEntity.ok().build();
    }

    @GetMapping(path = "/product/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.CategoryDTO> getProductCategory(@PathVariable(required = false) String id) {
        if (Objects.nonNull(id) && !id.isEmpty()) {
            return productCategoryService.getElement(UUID.fromString(id))
                    .map(CategoryMapper::map)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping(path = "/product", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.CategoryDTO>> getProductCategories() {
        return ResponseEntity.ok(productCategoryService.getElements().stream()
                .map(CategoryMapper::map)
                .toList());
    }

    @PostMapping(path = "/product", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.CategoryDTO> createProductCategory(@RequestBody ApiProtocol.CategoryDTO dto) {
        ProductCategory newElement = productCategoryService.saveElement(CategoryMapper.mapProductCategory(dto));
        return ResponseEntity.ok(CategoryMapper.map(newElement));
    }

    @DeleteMapping(path = "/product", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> deleteProductCategory(@RequestBody ApiProtocol.CategoryDTO dto) {
        dto.id().ifPresent(id -> productCategoryService.deleteElement(UUID.fromString(id)));
        return ResponseEntity.ok().build();
    }
}
