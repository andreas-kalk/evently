package com.kalk.evently.backend.masterdata.allergen;

import com.kalk.evently.backend.BaseService;
import org.springframework.stereotype.Service;

/**
 * Service class for managing Allergen entities.
 */
@Service
class AllergenService extends BaseService<String, Allergen> {

    public AllergenService(AllergenRepo repo) {
        super(repo);
    }
}
