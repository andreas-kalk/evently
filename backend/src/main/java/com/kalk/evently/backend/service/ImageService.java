package com.kalk.evently.backend.service;

import java.awt.image.BufferedImage;
import java.io.File;
import java.io.InputStream;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Optional;
import java.util.UUID;

import javax.imageio.ImageIO;

import dev.matrixlab.webp4j.NativeWebP;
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

                // Convert BufferedImage to WebP using NativeWebP
                File outputFile = targetPath.toFile();

                // Extract RGB array from BufferedImage
                byte[] rgbData = getRGBArray(originalImage);
                if (rgbData == null) {
                    log.warn("Failed to extract RGB data from image");
                    return Optional.empty();
                }

                // Use NativeWebP encoder with RGB data (4 parameters: data, width, height, stride)
                NativeWebP webPEncoder = new NativeWebP();
                int width = originalImage.getWidth();
                int height = originalImage.getHeight();
                int stride = width * 3; // 3 bytes per pixel (RGB)

                byte[] webpData = webPEncoder.encodeLosslessRGB(
                        rgbData,
                        width,
                        height,
                        stride
                );

                if (webpData != null && webpData.length > 0) {
                    // Write WebP data to file
                    try (java.io.FileOutputStream fos = new java.io.FileOutputStream(outputFile)) {
                        fos.write(webpData);
                    }
                } else {
                    log.warn("WebP encoding returned empty data");
                    return Optional.empty();
                }

                if (outputFile.exists() && outputFile.length() > 0) {
                    log.info("Successfully converted and saved image as: {}", filename);
                    return Optional.of(filename);
                } else {
                    log.warn("Failed to write image as WebP format - output file is empty or doesn't exist");
                    return Optional.empty();
                }
            }
        } catch (Exception e) {
            log.error("Error converting image to WebP: {}", e.getMessage(), e);
            return Optional.empty();
        }
    }

    /**
     * Alternative method to get RGB array using more efficient bulk operations.
     * This method is faster for large images.
     *
     * @param image the BufferedImage to extract RGB data from
     * @return byte array containing RGB values, or null if extraction fails
     */
    private byte[] getRGBArray(BufferedImage image) {
        if (image == null) {
            return null;
        }

        int width = image.getWidth();
        int height = image.getHeight();

        try {
            // Get RGB data in bulk
            int[] rgbData = image.getRGB(0, 0, width, height, null, 0, width);

            // Convert to byte array
            byte[] rgbArray = new byte[width * height * 3];
            int index = 0;

            for (int rgb : rgbData) {
                rgbArray[index++] = (byte) ((rgb >> 16) & 0xFF); // Red
                rgbArray[index++] = (byte) ((rgb >> 8) & 0xFF);  // Green
                rgbArray[index++] = (byte) (rgb & 0xFF);         // Blue
            }

            log.debug("Extracted RGB array (fast method) from {}x{} image, size: {} bytes", width, height, rgbArray.length);
            return rgbArray;

        } catch (Exception e) {
            log.error("Failed to extract RGB array (fast method) from BufferedImage: {}", e.getMessage(), e);
            return null;
        }
    }
}
