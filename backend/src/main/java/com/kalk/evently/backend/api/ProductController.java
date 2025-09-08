package com.kalk.evently.backend.api;

import java.util.Collection;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.ProductCategory;
import com.kalk.evently.backend.mapper.ProductCategoryMapper;
import com.kalk.evently.backend.mapper.ProductMapper;
import com.kalk.evently.backend.service.ImageService;
import com.kalk.evently.backend.service.ProductCategoryService;
import com.kalk.evently.backend.service.ProductService;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

/**
 * REST controller for managing products and product categories.
 */
@Slf4j
@AllArgsConstructor
@RestController
@RequestMapping(value = "/products")
public class ProductController {

    private final ProductCategoryService productCategoryService;

    private final ProductService productService;

    private final ImageService imageService;

    /**
     * Retrieves all products.
     *
     * @return A ResponseEntity containing a collection of ProductDTOs in JSON format.
     */
    public ResponseEntity<Collection<ApiProtocol.ProductDTO>> getProducts() {
        return ResponseEntity.ok(productService.getElements().stream()
                .map(ProductMapper::map)
                .toList());
    }

    /**
     * Retrieves products by category if categoryId is provided, otherwise retrieves all products.
     *
     * @param categoryId The UUID of the category to filter products by (optional).
     * @return A ResponseEntity containing a collection of ProductDTOs in JSON format.
     */
    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.ProductDTO>> getProductsByCategory(@RequestParam(value = "category", required = false) String categoryId) {
        if(categoryId == null || categoryId.isBlank()) {
            return getProducts();
        }

        return ResponseEntity.ok(productService.getByCategory(categoryId).stream()
                .map(ProductMapper::map)
                .toList());
    }

    /**
     * Retrieves a product by its ID.
     *
     * @param id The UUID of the product to retrieve.
     * @return A ResponseEntity containing the ProductDTO in JSON format if found, or a 404 Not Found status if not found.
     */
    @GetMapping(path = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.ProductDTO> getProduct(@PathVariable String id) {
        var product = productService.getElement(id);
        return product.map(p -> ResponseEntity.ok(ProductMapper.map(p))).orElse(ResponseEntity.notFound().build());
    }

    /**
     * Creates a new product.
     *
     * @param productDTO The ProductDTO containing the details of the product to create.
     * @return A ResponseEntity containing the created ProductDTO in JSON format.
     */
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.ProductDTO> createProduct(@RequestBody ApiProtocol.ProductDTO productDTO) {
        var newProduct = productService.saveElement(ProductMapper.map(productDTO));
        return ResponseEntity.ok(ProductMapper.map(newProduct));
    }

    /**
     * Retrieves all product categories.
     *
     * @return A ResponseEntity containing a collection of ProductCategoryDTOs in JSON format.
     */
    @GetMapping(path = "/categories", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.ProductCategoryDTO>> getProductCategories() {
        return ResponseEntity.ok(productCategoryService.getElements().stream()
                .map(ProductCategoryMapper::map)
                .toList());
    }

    /**
     * Creates a new product category.
     *
     * @param dto The ProductCategoryDTO containing the details of the category to create.
     * @return A ResponseEntity containing the created ProductCategoryDTO in JSON format.
     */
    @PostMapping(path = "/categories", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.ProductCategoryDTO> createProductCategory(@RequestBody ApiProtocol.ProductCategoryDTO dto) {
        ProductCategory newType = productCategoryService.saveElement(ProductCategoryMapper.map(dto));
        return ResponseEntity.ok(ProductCategoryMapper.map(newType));
    }

    /**
     * Retrieves an image by its name.
     *
     * @param imageName The name of the image to retrieve.
     * @return A ResponseEntity containing the image resource if found, or a 404 Not Found status if not found.
     */
    @GetMapping("/media/{imageName}")
    public ResponseEntity<Resource> getImage(@PathVariable String imageName) {
        return imageService.resolveImage(imageName)
                .map(i -> ResponseEntity.ok().contentType(MediaType.IMAGE_PNG).body(i))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Uploads an image file, converts it to WebP format and saves it.
     *
     * @param file The image file to upload (optional)
     * @return A ResponseEntity containing the filename of the saved image or error response
     */
    @PostMapping(value = "/media/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiProtocol.ImageUploadResponse> uploadImage(@RequestParam(value = "image", required = false) MultipartFile file) {
        log.info("Attempting to upload image");

        // Validate file parameter exists
        if (file == null) {
            log.warn("Upload failed: No file parameter provided");
            return ResponseEntity.badRequest()
                    .body(new ApiProtocol.ImageUploadResponse(null, "No file parameter provided. Please include a 'file' parameter in your multipart request.", false));
        }

        // Validate file is not empty
        if (file.isEmpty()) {
            log.warn("Upload failed: File is empty");
            return ResponseEntity.badRequest()
                    .body(new ApiProtocol.ImageUploadResponse(null, "File is empty", false));
        }

        log.info("Processing upload for file: {} (size: {} bytes)", file.getOriginalFilename(), file.getSize());

        // Check if file is an image
        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            log.warn("Upload failed: File is not an image. Content type: {}", contentType);
            return ResponseEntity.badRequest()
                    .body(new ApiProtocol.ImageUploadResponse(null, "File must be an image. Received content type: " + contentType, false));
        }

        // Convert and save image
        return imageService.convertAndSaveAsWebP(file)
                .map(filename -> {
                    log.info("Image uploaded successfully: {}", filename);
                    return ResponseEntity.ok(new ApiProtocol.ImageUploadResponse(filename, "Upload successful", true));
                })
                .orElse(ResponseEntity.internalServerError()
                        .body(new ApiProtocol.ImageUploadResponse(null, "Failed to process image", false)));
    }
}
