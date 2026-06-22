package com.kalk.evently.backend.mapper;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.Product;
import com.kalk.evently.backend.masterdata.categories.CategoryMapper;

/**
 * Mapper class for converting between Product entity and ProductDTO.
 */
public class ProductMapper {

    private ProductMapper() {

    }

    /**
     * Maps a Product entity to a ProductDTO.
     *
     * @param entity the Product entity to map
     * @return the mapped ProductDTO
     */
    public static ApiProtocol.ProductDTO map(Product entity) {
        return new ApiProtocol.ProductDTO(
                Optional.ofNullable(entity.getId()).map(UUID::toString),
                entity.getKey(),
                entity.getName(),
                entity.getShortText(),
                entity.getDescription(),
                entity.isAvailable(),
                entity.getImageName(),
                CategoryMapper.map(entity.getCategory()),
                entity.getFeatures().stream().map(ProductFeatureMapper::map).toList(),
                entity.getOptions().stream().map(ProductOptionMapper::map).toList(),
                entity.getGalleryImages().stream().map(ProductImageMapper::map).toList(),
                entity.getNotes().stream().map(ProductNoteMapper::map).toList(),
                entity.getPrices().stream().map(PriceMapper::map).toList(),
                mapMetadata(entity)
        );
    }

    /**
     * Maps a ProductDTO to a Product entity.
     *
     * @param dto the ProductDTO to map
     * @return the mapped Product entity
     */
    public static Product map(ApiProtocol.ProductDTO dto) {
        Product product = new Product();
        dto.id().ifPresent(id -> product.setId(UUID.fromString(id)));
        product.setKey(dto.key());
        product.setName(dto.name());
        product.setShortText(dto.shortText());
        product.setDescription(dto.description());
        product.setAvailable(dto.available());
        product.setImageName(dto.imageName());
        product.setCategory(CategoryMapper.mapProductCategory(dto.category()));
        product.setFeatures(Optional.ofNullable(dto.features()).map(f -> f.stream().map(ProductFeatureMapper::map).toList()).orElse(List.of()));
        product.setOptions(Optional.ofNullable(dto.options()).map(o -> o.stream().map(ProductOptionMapper::map).toList()).orElse(List.of()));
        product.setGalleryImages(Optional.ofNullable(dto.galleryImages()).map(g -> g.stream().map(ProductImageMapper::map).toList()).orElse(List.of()));
        product.setNotes(Optional.ofNullable(dto.notes()).map(n -> n.stream().map(ProductNoteMapper::map).toList()).orElse(List.of()));
        product.setPrices(Optional.ofNullable(dto.prices()).map(prices -> prices.stream().map(PriceMapper::mapProduct).toList()).orElse(List.of()));

        if (dto.metadata() != null) {
            product.setWebTitle(dto.metadata().title());
            product.setWebDescription(dto.metadata().description());
            product.setWebUrl(dto.metadata().url());
            product.setWebImageUrl(dto.metadata().imageUrl());
            product.setWebKeywords(dto.metadata().keywords());
        }

        return product;
    }

    private static ApiProtocol.ProductMetadataDTO mapMetadata(Product entity) {
        return new ApiProtocol.ProductMetadataDTO(
                entity.getWebTitle(),
                entity.getWebDescription(),
                entity.getWebUrl(),
                entity.getWebImageUrl(),
                entity.getWebKeywords()
        );
    }
}
