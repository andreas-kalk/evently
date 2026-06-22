package com.kalk.evently.backend.service;

import java.time.LocalDate;
import java.util.Collection;
import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import com.kalk.evently.backend.entity.Product;
import com.kalk.evently.backend.repo.ProductRepo;
import org.springframework.stereotype.Service;

/**
 * Service class for managing products.
 */
@Service
public class ProductService extends BaseService<UUID, Product> {

    private final ProductRepo repo;

    public ProductService(ProductRepo repo) {
        super(repo);
        this.repo = repo;
    }

    /**
     * Allows fetching a product by either its UUID or its unique key.
     * If the provided id is a valid UUID, it fetches by UUID; otherwise, it fetches by key.
     */
    public Optional<Product> getElement(String id) {
        try {
            UUID uuid = UUID.fromString(id);
            return getElement(uuid);
        } catch (IllegalArgumentException e) {
            return repo.findByKey(id);
        }
    }

    /**
     * When saving a product, update its lastModified date to the current date.
     */
    @Override
    public Product saveElement(Product element) {
        element.setLastModified(LocalDate.now());
        return super.saveElement(element);
    }

    /**
     * Fetches all products belonging to a specific category by the category's UUID string.
     */
    public Collection<Product> getByCategory(String categoryId) {
        UUID categoryUUID = UUID.fromString(categoryId);
        return repo.findByCategoryId(categoryUUID);
    }
}
