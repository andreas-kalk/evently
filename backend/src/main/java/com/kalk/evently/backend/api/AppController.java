package com.kalk.evently.backend.api;

import com.kalk.evently.backend.service.SitemapService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Controller to handle application-wide endpoints.
 */
@AllArgsConstructor
@RestController
@RequestMapping()
public class AppController {

    private final SitemapService sitemapService;

    /**
     * Endpoint to retrieve the sitemap in XML format.
     * The sitemap contains all static sites and product sites stored in the database.
     *
     * @return ResponseEntity containing the sitemap XML.
     */
    @GetMapping(value = "/sitemap.xml", produces = MediaType.APPLICATION_XML_VALUE)
    public ResponseEntity<String> getSitemap() {
        String sitemap = sitemapService.generateSitemap();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_XML_VALUE + "; charset=UTF-8")
                .body(sitemap);
    }
}
