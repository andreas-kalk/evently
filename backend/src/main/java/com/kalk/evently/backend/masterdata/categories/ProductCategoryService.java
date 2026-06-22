package com.kalk.evently.backend.masterdata.categories;

import java.util.UUID;

import com.kalk.evently.backend.BaseService;
import org.springframework.stereotype.Service;

/**
 * Service class for managing {@link ProductCategory} entities.
 */
@Service
class ProductCategoryService extends BaseService<UUID, ProductCategory> {

    ProductCategoryService(ProductCategoryRepo repo) {
        super(repo);
    }
}
