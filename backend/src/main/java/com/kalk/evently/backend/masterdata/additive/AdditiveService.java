package com.kalk.evently.backend.masterdata.additive;

import com.kalk.evently.backend.BaseService;
import org.springframework.stereotype.Service;

/**
 * Service class for managing Additive entities.
 */
@Service
class AdditiveService extends BaseService<String, Additive> {

    public AdditiveService(AdditiveRepo repo) {
        super(repo);
    }
}
