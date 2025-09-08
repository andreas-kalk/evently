package com.kalk.evently.backend.mapper;

import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.Request;
import com.kalk.evently.backend.entity.RequestProduct;
import com.kalk.evently.backend.entity.RequestProductOption;
import com.kalk.evently.backend.enums.RequestStatus;

/**
 * Mapper class for converting between Request entity and RequestDTO.
 */
public class RequestMapper {

    private RequestMapper() {

    }

    /**
     * Maps a Request entity to a RequestDTO.
     *
     * @param entity the Request entity to map
     * @return the mapped RequestDTO
     */
    public static ApiProtocol.RequestDTO map(Request entity) {
        return new ApiProtocol.RequestDTO(
                Optional.of(entity.getId()).map(UUID::toString),
                new ApiProtocol.ContactDTO(
                        entity.getFirstName(),
                        entity.getLastName(),
                        entity.getEmail(),
                        entity.getPhone()
                ),
                new ApiProtocol.RentalPeriodDTO(
                        entity.getStartDate(),
                        entity.getEndDate()
                ),
                entity.getSelectedProducts().stream().map(RequestMapper::mapRequestedProduct).toList(),
                entity.isConfirmed(),
                entity.isNotified(),
                Optional.ofNullable(entity.getStatus()).map(RequestStatus::toString)
        );
    }

    private static ApiProtocol.RequestedProductDTO mapRequestedProduct(RequestProduct requestProduct) {
        return new ApiProtocol.RequestedProductDTO(
                requestProduct.getProduct().getId().toString(),
                requestProduct.getQuantity(),
                requestProduct.getSelectedOptions().stream().map(RequestProductOption::getId).map(UUID::toString).toList()
        );
    }
}
