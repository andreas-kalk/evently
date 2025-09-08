package com.kalk.evently.backend.dto;

import java.time.LocalDate;
import java.util.Collection;
import java.util.Optional;

/**
 * This class defines the API protocol for the backend service.
 * It contains data transfer objects (DTOs) used in API communication.
 */
public class ApiProtocol {

    /**
     * Data Transfer Object representing a Product Category.
     *
     * @param id the unique identifier of the product category
     * @param name the name of the product category
     */
    public record ProductCategoryDTO(Optional<String> id, String name) {

    }

    /**
     * Data Transfer Object representing a Price Type.
     *
     * @param id the unique identifier of the price type
     * @param name the name of the price type
     * @param label the label of the price type
     */
    public record PriceTypeDTO(Optional<String> id, String name, String label) {

    }

    /**
     * Data Transfer Object representing a Product Feature.
     *
     * @param id the unique identifier of the product feature
     * @param name the name of the product feature
     */
    public record ProductFeatureDTO(Optional<String> id, String name) {

    }

    /**
     * Data Transfer Object representing a Product Note.
     *
     * @param id the unique identifier of the product note
     * @param type the type of the note
     * @param note the content of the note
     * @param title the title of the note
     * @param index the index or order of the note
     */
    public record ProductNoteDTO(Optional<String> id, String type, String title, String note, Integer index) {

    }

    /**
     * Data Transfer Object representing a Product Option.
     *
     * @param id the unique identifier of the product option
     * @param name the name of the product option
     * @param description the description of the product option
     * @param required indicates if the option is required
     * @param prices the collection of prices associated with the product option
     */
    public record ProductOptionDTO(Optional<String> id, String name, String description, boolean required, Collection<PriceDTO> prices) {

    }

    /**
     * Data Transfer Object representing a Product Image.
     *
     * @param id the unique identifier of the product image
     * @param imageName the image data in base64 format
     * @param position the position of the image in a sequence
     */
    public record ProductImageDTO(Optional<String> id, String imageName, Integer position) {

    }

    /**
     * Data Transfer Object representing a Price.
     *
     * @param id the unique identifier of the product price
     * @param price the price value
     * @param priceType the associated price type
     * @param defaultPrice indicates if this price is the default price
     */
    public record PriceDTO(Optional<String> id, double price, PriceTypeDTO priceType, boolean defaultPrice) {

    }

    /**
     * Data Transfer Object representing Product Metadata.
     *
     * @param title the title of the product metadata
     * @param description the description of the product metadata
     * @param url the URL associated with the product metadata
     * @param imageUrl the image URL associated with the product metadata
     * @param keywords the keywords associated with the product metadata
     */
    public record ProductMetadataDTO(String title, String description, String url, String imageUrl, String keywords) {

    }

    /**
     * Data Transfer Object representing a Product.
     *
     * @param id the unique identifier of the product
     * @param key the unique key of the product
     * @param name the name of the product
     * @param shortText a short text description of the product
     * @param description a detailed description of the product
     * @param available indicates if the product is available
     * @param imageName the filename of the product image
     * @param category the category to which the product belongs
     * @param features the collection of features associated with the product
     * @param options the collection of options available for the product
     * @param galleryImages the collection of gallery images for the product
     * @param notes the collection of notes associated with the product
     * @param prices the collection of prices associated with the product
     * @param metadata the metadata associated with the product
     */
    public record ProductDTO(Optional<String> id, String key, String name, String shortText, String description, Boolean available, String imageName,
                             ProductCategoryDTO category, Collection<ProductFeatureDTO> features, Collection<ProductOptionDTO> options,
                             Collection<ProductImageDTO> galleryImages, Collection<ProductNoteDTO> notes, Collection<PriceDTO> prices,
                             ProductMetadataDTO metadata) {

    }

    /**
     * Data Transfer Object representing contact information.
     *
     * @param firstName the first name of the contact
     * @param lastName the last name of the contact
     * @param email the email address of the contact
     * @param phone the phone number of the contact
     */
    public record ContactDTO(String firstName, String lastName, String email, String phone) {

    }

    /**
     * Data Transfer Object representing a rental period.
     *
     * @param startDate the start date of the rental period
     * @param endDate the end date of the rental period
     */
    public record RentalPeriodDTO(LocalDate startDate, LocalDate endDate) {

    }

    /**
     * Data Transfer Object representing a requested product.
     *
     * @param productId the unique identifier of the requested product
     * @param quantity the quantity of the requested product
     * @param selectedOptions the collection of selected options for the requested product
     */
    public record RequestedProductDTO(String productId, int quantity, Collection<String> selectedOptions) {

    }

    /**
     * Data Transfer Object representing a rental request.
     *
     * @param id the unique identifier of the request
     * @param contact the contact information of the requester
     * @param rentalPeriod the rental period details
     * @param products the collection of requested products
     * @param confirmed indicates if the request has been confirmed
     * @param notified indicates if the requester has been notified
     * @param status the status of the request (e.g., "new", "in progress", "completed")
     */
    public record RequestDTO(Optional<String> id, ContactDTO contact, RentalPeriodDTO rentalPeriod, Collection<RequestedProductDTO> products,
                             Boolean confirmed,
                             Boolean notified,
                             Optional<String> status) {

    }

    /**
     * Data Transfer Object representing a message sent via contact form.
     *
     * @param id the unique identifier of the message
     * @param name the name of the sender
     * @param email the email address of the sender
     * @param phone the phone number of the sender
     * @param subject the subject of the message
     * @param message the content of the message
     * @param confirmed indicates if the message has been confirmed
     * @param notified indicates if the sender has been notified
     * @param status the status of the message (e.g., "new", "in progress", "resolved")
     */
    public record MessageDTO(Optional<String> id, String name, String email, String phone, String subject, String message, Boolean confirmed,
                             Boolean notified, Optional<String> status) {

    }

    /**
     * Data Transfer Object representing an image upload response.
     *
     * @param filename the filename of the uploaded image (null if upload failed)
     * @param message a message describing the upload result
     * @param success indicates if the upload was successful
     */
    public record ImageUploadResponse(String filename, String message, boolean success) {

    }
}
