package com.kalk.evently.backend.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.Product;
import com.kalk.evently.backend.entity.ProductOption;
import com.kalk.evently.backend.entity.ProductPrice;
import com.kalk.evently.backend.entity.Request;
import com.kalk.evently.backend.entity.RequestProduct;
import com.kalk.evently.backend.enums.RequestStatus;
import com.kalk.evently.backend.repo.RequestRepo;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

/**
 * Service class for managing requests.
 */
@Slf4j
@Service
public class RequestService extends BaseService<UUID, Request> {

    private final ProductService productService;

    public RequestService(ProductService productService, RequestRepo repo) {
        super(repo);
        this.productService = productService;
    }

    /**
     * Creates a new request based on the provided DTO.
     *
     * @param dto The RequestDTO containing request details.
     * @return The created Request entity.
     */
    public Request createNewRequest(ApiProtocol.RequestDTO dto) {
        Request request = new Request();
        request.setCreatedAt(LocalDateTime.now());
        request.setFirstName(dto.contact().firstName());
        request.setLastName(dto.contact().lastName());
        request.setEmail(dto.contact().email());
        request.setPhone(dto.contact().phone());
        request.setStartDate(dto.rentalPeriod().startDate());
        request.setEndDate(dto.rentalPeriod().endDate());
        dto.status().ifPresentOrElse(s -> request.setStatus(RequestStatus.valueOf(s)), () -> request.setStatus(RequestStatus.NEW));

        dto.products().forEach(p -> {
            var productOpt = productService.getElement(UUID.fromString(p.productId()));

            if (productOpt.isPresent()) {
                RequestProduct selectedProduct = createSelectedProduct(p, productOpt.get());

                p.selectedOptions().forEach(selectedOption -> {
                    Optional<ProductOption> option =
                            productOpt.get().getOptions().stream().filter(o -> o.getId().equals(UUID.fromString(selectedOption))).findFirst();

                    if (option.isPresent()) {
                        selectedProduct.addSelectedOption(option.get());
                    } else {
                        log.warn("No option with id {} for product {}", selectedOption, p.productId());
                    }

                });
                request.addSelectedProduct(selectedProduct);

            } else {
                log.warn("No product with id {}", p.productId());
            }
        });

        return super.saveElement(request);
    }

    private RequestProduct createSelectedProduct(ApiProtocol.RequestedProductDTO dto, Product product) {
        RequestProduct selectedProduct = new RequestProduct();
        selectedProduct.setProduct(product);
        selectedProduct.setQuantity(dto.quantity());
        selectedProduct.setPrice(product.getPrices().stream().filter(ProductPrice::isDefaultPrice).findFirst().map(ProductPrice::getPrice)
                .orElse(BigDecimal.ZERO));
        return selectedProduct;
    }
}
