package com.kalk.evently.backend.entity;

import java.time.LocalDate;
import java.util.Collection;
import java.util.UUID;

import com.kalk.evently.backend.masterdata.categories.ProductCategory;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.UuidGenerator;

@Entity
@Table(name = "product")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class Product {

    @Id
    @UuidGenerator
    private UUID id;

    @Column(name = "search_key", unique = true, length = 70)
    private String key;

    @Column(name = "name", nullable = false, length = 50)
    private String name;

    @Column(name = "short_text", length = 100)
    private String shortText;

    @Column(name = "description", nullable = false, length = 5000)
    private String description;

    @Column(name = "available")
    private boolean available;

    @Column(name = "image_name", nullable = false)
    private String imageName;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL)
    private Collection<ProductImage> galleryImages;

    @ManyToOne
    @JoinColumn(name = "product_category_id", nullable = false)
    private ProductCategory category;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL)
    private Collection<ProductFeature> features;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL)
    private Collection<ProductOption> options;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL)
    private Collection<ProductNote> notes;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL)
    private Collection<ProductPrice> prices;

    @Column(name = "web_title", length = 50)
    private String webTitle;

    @Column(name = "web_description")
    private String webDescription;

    @Column(name = "web_url")
    private String webUrl;

    @Column(name = "web_image_url")
    private String webImageUrl;

    @Column(name = "web_keywords")
    private String webKeywords;

    @Column(name = "last_modified")
    private LocalDate lastModified;

    public void setFeatures(Collection<ProductFeature> features) {
        features.forEach(f -> f.setProduct(this));
        this.features = features;
    }

    public void setOptions(Collection<ProductOption> options) {
        options.forEach(o -> o.setProduct(this));
        this.options = options;
    }

    public void setGalleryImages(Collection<ProductImage> galleryImages) {
        galleryImages.forEach(g -> g.setProduct(this));
        this.galleryImages = galleryImages;
    }

    public void setNotes(Collection<ProductNote> notes) {
        notes.forEach(n -> n.setProduct(this));
        this.notes = notes;
    }

    public void setPrices(Collection<ProductPrice> prices) {
        prices.forEach(p -> p.setProduct(this));
        this.prices = prices;
    }

    public String getCleanedName() {
        if (name.contains(";")) {
            return name.substring(name.indexOf(";") + 1).trim();
        }
        return name;
    }
}

