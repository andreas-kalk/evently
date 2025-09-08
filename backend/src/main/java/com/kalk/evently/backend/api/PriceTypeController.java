package com.kalk.evently.backend.api;

import java.util.Collection;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.PriceType;
import com.kalk.evently.backend.mapper.PriceTypeMapper;
import com.kalk.evently.backend.service.PriceTypeService;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST controller for managing price types.
 */
@Slf4j
@AllArgsConstructor
@RestController
@RequestMapping(value = "/pricetypes")
public class PriceTypeController {

    private final PriceTypeService priceTypeService;

    /**
     * Retrieves all price types.
     *
     * @return A ResponseEntity containing a collection of PriceTypeDTOs in JSON format.
     */
    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.PriceTypeDTO>> getPriceTypes() {
        return ResponseEntity.ok(priceTypeService.getElements().stream()
                .map(PriceTypeMapper::map)
                .toList());
    }

    /**
     * Creates a new price type.
     *
     * @param dto The PriceTypeDTO containing the details of the price type to be created.
     * @return A ResponseEntity containing the created PriceTypeDTO in JSON format.
     */
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.PriceTypeDTO> createProductCategory(@RequestBody ApiProtocol.PriceTypeDTO dto) {
        PriceType newType = priceTypeService.saveElement(PriceTypeMapper.map(dto));
        return ResponseEntity.ok(PriceTypeMapper.map(newType));
    }
}
