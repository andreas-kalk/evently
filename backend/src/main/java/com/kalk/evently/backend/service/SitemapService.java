package com.kalk.evently.backend.service;

import java.io.StringWriter;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.transform.OutputKeys;
import javax.xml.transform.Transformer;
import javax.xml.transform.TransformerFactory;
import javax.xml.transform.dom.DOMSource;
import javax.xml.transform.stream.StreamResult;

import com.kalk.evently.backend.entity.Product;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.w3c.dom.Document;
import org.w3c.dom.Element;

/**
 * Service for generating XML sitemaps.
 */
@Slf4j
@Service
public class SitemapService {

    @Value("${app.base-url:https://www.event-ly.de}")
    private String baseUrl;

    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd");
    private static final String SITEMAP_NAMESPACE = "http://www.sitemaps.org/schemas/sitemap/0.9";

    private final ProductService productService;

    public SitemapService(ProductService productService) {
        this.productService = productService;
    }

    /**
     * Generates an XML sitemap including static pages and product pages.
     *
     * @return the XML sitemap as a string
     */
    public String generateSitemap() {
        try {
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            factory.setNamespaceAware(true);
            DocumentBuilder builder = factory.newDocumentBuilder();
            Document document = builder.newDocument();

            // Root Element erstellen
            Element urlset = document.createElementNS(SITEMAP_NAMESPACE, "urlset");
            document.appendChild(urlset);

            // Alle URLs der Website hinzufügen
            List<SitemapUrl> urls = new ArrayList<>(getSitemapUrls());
            urls.addAll(productService.getElements().stream().map(this::createProductSitemapUrl).toList());

            for (SitemapUrl sitemapUrl : urls) {
                Element url = document.createElementNS(SITEMAP_NAMESPACE, "url");

                Element loc = document.createElementNS(SITEMAP_NAMESPACE, "loc");
                loc.setTextContent(baseUrl + sitemapUrl.path());
                url.appendChild(loc);

                Element lastmod = document.createElementNS(SITEMAP_NAMESPACE, "lastmod");
                lastmod.setTextContent(sitemapUrl.lastmod());
                url.appendChild(lastmod);

                Element changefreq = document.createElementNS(SITEMAP_NAMESPACE, "changefreq");
                changefreq.setTextContent(sitemapUrl.changefreq());
                url.appendChild(changefreq);

                Element priority = document.createElementNS(SITEMAP_NAMESPACE, "priority");
                priority.setTextContent(sitemapUrl.priority());
                url.appendChild(priority);

                urlset.appendChild(url);
            }

            // XML als String ausgeben
            TransformerFactory transformerFactory = TransformerFactory.newInstance();
            Transformer transformer = transformerFactory.newTransformer();
            transformer.setOutputProperty(OutputKeys.INDENT, "yes");
            transformer.setOutputProperty(OutputKeys.ENCODING, "UTF-8");
            transformer.setOutputProperty("{http://xml.apache.org/xslt}indent-amount", "2");

            StringWriter writer = new StringWriter();
            transformer.transform(new DOMSource(document), new StreamResult(writer));

            return writer.toString();

        } catch (Exception e) {
            log.error("Fehler beim Generieren der Sitemap", e);
            return generateFallbackSitemap();
        }
    }

    private SitemapUrl createProductSitemapUrl(Product product) {
        LocalDate ld = product.getLastModified() == null ? LocalDate.now() : product.getLastModified();
        String lastModified = ld.format(DATE_FORMATTER);
        return new SitemapUrl("/products/" + product.getKey(), lastModified, "weekly", "0.8");
    }

    private List<SitemapUrl> getSitemapUrls() {
        String today = LocalDate.now().format(DATE_FORMATTER);
        String monthly = "monthly";
        String yearly = "yearly";

        return Arrays.asList(
                new SitemapUrl("/", today, "weekly", "1.0"),
                new SitemapUrl("/products", today, "weekly", "0.9"),
                new SitemapUrl("/catering", today, monthly, "0.7"),
                new SitemapUrl("/gallery", today, monthly, "0.5"),
                new SitemapUrl("/cart", today, yearly, "0.3"),
                new SitemapUrl("/contact", today, monthly, "0.6"),
                new SitemapUrl("/impressum", today, yearly, "0.2")
        );
    }

    private String generateFallbackSitemap() {
        return """
                <?xml version="1.0" encoding="UTF-8"?>
                <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
                  <url>
                    <loc>%s/</loc>
                    <lastmod>%s</lastmod>
                    <changefreq>weekly</changefreq>
                    <priority>1.0</priority>
                  </url>
                </urlset>
                """.formatted(baseUrl, LocalDate.now().format(DATE_FORMATTER));
    }

    private record SitemapUrl(String path, String lastmod, String changefreq, String priority) {

    }
}
