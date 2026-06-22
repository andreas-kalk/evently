package com.kalk.evently.backend.masterdata.allergen;

import java.util.Collection;
import java.util.Objects;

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
@RequestMapping(value = "/allergens")
class AllergenController {

    private final AllergenService allergenService;

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.AllergenDTO>> getAllergens() {
        return ResponseEntity.ok(allergenService.getElements().stream()
                .map(AllergenMapper::map)
                .toList());
    }

    @GetMapping(path = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.AllergenDTO> getAllergen(@PathVariable(required = false) String id) {
        if (Objects.nonNull(id) && !id.isEmpty()) {
            return allergenService.getElement(id)
                    .map(AllergenMapper::map)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.AllergenDTO> createAllergen(@RequestBody ApiProtocol.AllergenDTO dto) {
        Allergen newElement = allergenService.saveElement(AllergenMapper.map(dto));
        return ResponseEntity.ok(AllergenMapper.map(newElement));
    }

    @DeleteMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> deleteAllergen(@RequestBody ApiProtocol.AllergenDTO dto) {
        allergenService.deleteElement(dto.id());
        return ResponseEntity.ok().build();
    }
}
