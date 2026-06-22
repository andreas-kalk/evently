package com.kalk.evently.backend.masterdata.additive;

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
@RequestMapping(value = "/additives")
class AdditiveController {

    private final AdditiveService additiveService;

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.AdditiveDTO>> getAdditives() {
        return ResponseEntity.ok(additiveService.getElements().stream()
                .map(AdditiveMapper::map)
                .toList());
    }

    @GetMapping(path = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.AdditiveDTO> getAdditive(@PathVariable(required = false) String id) {
        if (Objects.nonNull(id) && !id.isEmpty()) {
            return additiveService.getElement(id)
                    .map(AdditiveMapper::map)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.AdditiveDTO> createAdditive(@RequestBody ApiProtocol.AdditiveDTO dto) {
        Additive newElement = additiveService.saveElement(AdditiveMapper.map(dto));
        return ResponseEntity.ok(AdditiveMapper.map(newElement));
    }

    @DeleteMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> deleteAdditive(@RequestBody ApiProtocol.AdditiveDTO dto) {
        additiveService.deleteElement(dto.id());
        return ResponseEntity.ok().build();
    }
}
