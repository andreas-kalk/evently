// Statische Bildressourcen - Kommerziell lizenzfreie Bilder
// Diese Datei enthält Referenzen zu lokalen Bildressourcen, die als Ersatz für externe Bilder verwendet werden

// Event & Party Bilder
export const HERO_IMAGES = {
    landing: '/src/assets/images/hero-event-planning.jpg',
    products: '/src/assets/images/hero-equipment.jpg',
    catering: '/src/assets/images/hero-catering.jpg',
    gallery: '/src/assets/images/hero-gallery.jpg',
    cart: '/src/assets/images/hero-cart.jpg',
} as const;

// Fallback Bilder
export const FALLBACK_IMAGES = {
    productPlaceholder: '/src/assets/images/product-placeholder.jpg',
    noImage: '/src/assets/images/no-image-available.jpg',
} as const;

// Gallery Bilder (Beispiel-Events)
export const GALLERY_IMAGES = {
    wedding1: '/src/assets/images/gallery/wedding-tent-setup.jpg',
    wedding2: '/src/assets/images/gallery/wedding-reception.jpg',
    corporate1: '/src/assets/images/gallery/corporate-event.jpg',
    corporate2: '/src/assets/images/gallery/business-meeting.jpg',
    birthday1: '/src/assets/images/gallery/birthday-party.jpg',
    birthday2: '/src/assets/images/gallery/party-decoration.jpg',
    equipment1: '/src/assets/images/gallery/sound-equipment.jpg',
    equipment2: '/src/assets/images/gallery/lighting-setup.jpg',
    catering1: '/src/assets/images/gallery/catering-buffet.jpg',
    catering2: '/src/assets/images/gallery/party-food.jpg',
} as const;

// Bildmetadaten für SEO
export const IMAGE_METADATA = {
    [HERO_IMAGES.landing]: {
        alt: 'Professionelle Eventplanung und Ausstattung für unvergessliche Veranstaltungen',
        title: 'Event-ly Eventausstattung',
    },
    [HERO_IMAGES.products]: {
        alt: 'Hochwertige Veranstaltungstechnik und Equipment',
        title: 'Professionelle Eventausstattung',
    },
    [HERO_IMAGES.catering]: {
        alt: 'Köstliches Catering und Gastronomie für Events',
        title: 'Event Catering Services',
    },
    [HERO_IMAGES.gallery]: {
        alt: 'Galerie erfolgreicher Events und Veranstaltungen',
        title: 'Event Galerie',
    },
    [HERO_IMAGES.cart]: {
        alt: 'Warenkorb für Eventausstattung',
        title: 'Warenkorb',
    },
} as const;
