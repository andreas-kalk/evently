package com.kalk.evently.backend.service;

import java.util.UUID;

import com.kalk.evently.backend.entity.ProductCategory;
import com.kalk.evently.backend.repo.ProductCategoryRepo;
import org.springframework.stereotype.Service;

/**
 * Service class for managing ProductCategory entities.
 */
@Service
public class ProductCategoryService extends BaseService<UUID, ProductCategory> {

    public ProductCategoryService(ProductCategoryRepo repo) {
        super(repo);
    }
}
