package com.kalk.evently.backend.masterdata.additive;

import com.kalk.evently.backend.dto.ApiProtocol;

public class AdditiveMapper {

    private AdditiveMapper() {
    }

    public static Additive map(ApiProtocol.AdditiveDTO dto) {
        Additive additive = new Additive();
        additive.setCode(dto.id());
        additive.setName(dto.name());
        additive.setDescription(dto.description());
        return additive;
    }

    public static ApiProtocol.AdditiveDTO map(Additive additive) {
        return new ApiProtocol.AdditiveDTO(additive.getCode(), additive.getName(), additive.getDescription());
    }
}
