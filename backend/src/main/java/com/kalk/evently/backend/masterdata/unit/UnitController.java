package com.kalk.evently.backend.masterdata.unit;

import java.util.Collection;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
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
@RequestMapping(value = "/units")
class UnitController {

    private final UnitService unitService;

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.UnitDTO>> getUnits() {
        return ResponseEntity.ok(unitService.getElements().stream()
                .map(UnitMapper::map)
                .toList());
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.UnitDTO> createUnit(@RequestBody ApiProtocol.UnitDTO dto) {
        Unit newElement = unitService.saveElement(UnitMapper.map(dto));
        return ResponseEntity.ok(UnitMapper.map(newElement));
    }

    @DeleteMapping
    public ResponseEntity<Void> deleteAllergen(@RequestBody ApiProtocol.UnitDTO dto) {
        dto.id().ifPresent(id ->
                unitService.deleteElement(UUID.fromString(id))
        );
        return ResponseEntity.ok().build();
    }
}
