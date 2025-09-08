package com.kalk.evently.backend.service;

import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Optional;
import java.util.UUID;

import javax.imageio.ImageIO;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/**
 * Service for handling image files.
 */
@Slf4j
@Service
public class ImageService {

    @Value("${app.image.storage-path}")
    private String imageStoragePath;

    /**
     * Resolves an image by its filename.
     *
     * @param filename the name of the image file
     * @return an Optional containing the Resource if found, otherwise empty
     */
    public Optional<Resource> resolveImage(String filename) {
        Path file = Paths.get(imageStoragePath).resolve(filename);
        if (file.toFile().exists()) {
            try {
                return Optional.of(new UrlResource(file.toUri()));
            } catch (MalformedURLException e) {
                log.warn("Could not load image {}, {}", filename, e.getMessage());
                return Optional.empty();
            }
        }
        return Optional.empty();
    }

    /**
     * Converts an uploaded image to WebP format and saves it to the storage path.
     *
     * @param imageFile the uploaded image file
     * @return the filename of the saved WebP image, or empty if conversion failed
     */
    public Optional<String> convertAndSaveAsWebP(MultipartFile imageFile) {
        if (imageFile == null || imageFile.isEmpty()) {
            log.warn("Image file is null or empty");
            return Optional.empty();
        }

        try {
            // Generate unique filename with .webp extension
            String filename = UUID.randomUUID() + ".webp";
            Path storagePath = Paths.get(imageStoragePath);

            // Create storage directory if it doesn't exist
            if (!Files.exists(storagePath)) {
                Files.createDirectories(storagePath);
            }

            Path targetPath = storagePath.resolve(filename);

            // Read the original image
            try (InputStream inputStream = imageFile.getInputStream()) {
                BufferedImage originalImage = ImageIO.read(inputStream);

                if (originalImage == null) {
                    log.warn("Could not read image file: {}", imageFile.getOriginalFilename());
                    return Optional.empty();
                }

                // Write as WebP format
                File outputFile = targetPath.toFile();
                boolean success = ImageIO.write(originalImage, "webp", outputFile);

                if (success) {
                    log.info("Successfully converted and saved image as: {}", filename);
                    return Optional.of(filename);
                } else {
                    log.warn("Failed to write image as WebP format");
                    return Optional.empty();
                }
            }
        } catch (IOException e) {
            log.error("Error converting image to WebP: {}", e.getMessage(), e);
            return Optional.empty();
        }
    }

    /**
     * Converts an image from InputStream to WebP format and saves it to the storage path.
     *
     * @param inputStream the image input stream
     * @param originalFilename the original filename for logging purposes
     * @return the filename of the saved WebP image, or empty if conversion failed
     */
    public Optional<String> convertAndSaveAsWebP(InputStream inputStream, String originalFilename) {
        if (inputStream == null) {
            log.warn("InputStream is null");
            return Optional.empty();
        }

        try {
            // Generate unique filename with .webp extension
            String filename = UUID.randomUUID().toString() + ".webp";
            Path storagePath = Paths.get(imageStoragePath);

            // Create storage directory if it doesn't exist
            if (!Files.exists(storagePath)) {
                Files.createDirectories(storagePath);
            }

            Path targetPath = storagePath.resolve(filename);

            // Read the original image
            BufferedImage originalImage = ImageIO.read(inputStream);

            if (originalImage == null) {
                log.warn("Could not read image from InputStream: {}", originalFilename);
                return Optional.empty();
            }

            // Write as WebP format
            File outputFile = targetPath.toFile();
            boolean success = ImageIO.write(originalImage, "webp", outputFile);

            if (success) {
                log.info("Successfully converted and saved image as: {}", filename);
                return Optional.of(filename);
            } else {
                log.warn("Failed to write image as WebP format");
                return Optional.empty();
            }
        } catch (IOException e) {
            log.error("Error converting image to WebP: {}", e.getMessage(), e);
            return Optional.empty();
        }
    }
}
