package com.kalk.evently.backend.masterdata.allergen;

import com.kalk.evently.backend.dto.ApiProtocol;

public class AllergenMapper {

    private AllergenMapper() {
    }

    public static Allergen map(ApiProtocol.AllergenDTO dto) {
        Allergen allergen = new Allergen();
        allergen.setCode(dto.id());
        allergen.setName(dto.name());
        allergen.setDescription(dto.description());
        return allergen;
    }

    public static ApiProtocol.AllergenDTO map(Allergen allergen) {
        return new ApiProtocol.AllergenDTO(allergen.getCode(), allergen.getName(), allergen.getDescription());
    }
}
