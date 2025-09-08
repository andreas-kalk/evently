// Image utilities für lokale Bildressourcen
import { IMAGE_METADATA } from './index';

// Import Hero Images
import heroCart from './hero-cart.jpg';
import heroCatering from './hero-catering.jpg';
import heroContact from './hero-contact.jpg';
import heroEquipment from './hero-equipment.jpg';
import heroEventPlanning from './hero-event-planning.jpg';
import heroGallery from './hero-gallery.jpg';
import heroImpressum from './hero-impressum.jpg';

// Import Fallback Images
import noImageAvailable from './no-image-available.jpg';
import productPlaceholder from './product-placeholder.jpg';

// Import Gallery Images
import birthdayParty from './gallery/birthday-party.jpg';
import businessMeeting from './gallery/business-meeting.jpg';
import cateringBuffet from './gallery/catering-buffet.jpg';
import corporateEvent from './gallery/corporate-event.jpg';
import lightingSetup from './gallery/lighting-setup.jpg';
import partyDecoration from './gallery/party-decoration.jpg';
import soundEquipment from './gallery/sound-equipment.jpg';
import weddingReception from './gallery/wedding-reception.jpg';
import weddingTentSetup from './gallery/wedding-tent-setup.jpg';

// Hero Image Mapping
export const getHeroImage = (page: 'landing' | 'products' | 'catering' | 'gallery' | 'cart' | 'contact' | 'impressum'): string => {
    const imageMap = {
        landing: heroEventPlanning,
        products: heroEquipment,
        catering: heroCatering,
        gallery: heroGallery,
        cart: heroCart,
        contact: heroContact,
        impressum: heroImpressum
    };

    return imageMap[page];
};

// Fallback Image Mapping
export const getFallbackImage = (type: 'product' | 'noImage'): string => {
    const imageMap = {
        product: productPlaceholder,
        noImage: noImageAvailable,
    };

    return imageMap[type];
};

// Gallery Image Mapping mit Metadaten
export const getGalleryImages = () => [
    {
        id: 1,
        src: weddingTentSetup,
        title: 'Große Hochzeitsfeier',
        category: 'Hochzeiten',
        description: 'Festzelt für 150 Gäste mit kompletter Ausstattung',
    },
    {
        id: 2,
        src: weddingReception,
        title: 'Elegante Hochzeitsfeier',
        category: 'Hochzeiten',
        description: 'Romantische Dekoration für den schönsten Tag',
    },
    {
        id: 3,
        src: corporateEvent,
        title: 'Firmenveranstaltung',
        category: 'Corporate Events',
        description: 'Professionelle Ausstattung für Business-Events',
    },
    {
        id: 4,
        src: businessMeeting,
        title: 'Geschäftstreffen',
        category: 'Corporate Events',
        description: 'Moderne Technik für erfolgreiche Meetings',
    },
    {
        id: 5,
        src: birthdayParty,
        title: 'Geburtstagsfeier',
        category: 'Geburtstage',
        description: 'Bunte Dekoration für unvergessliche Momente',
    },
    {
        id: 6,
        src: partyDecoration,
        title: 'Party-Dekoration',
        category: 'Geburtstage',
        description: 'Kreative Dekorationslösungen für jede Feier',
    },
    {
        id: 7,
        src: soundEquipment,
        title: 'Tontechnik-Setup',
        category: 'Technik',
        description: 'Professionelle Beschallung für jede Eventgröße',
    },
    {
        id: 8,
        src: lightingSetup,
        title: 'Beleuchtung',
        category: 'Technik',
        description: 'Stimmungsvolle Lichttechnik für Ihre Veranstaltung',
    },
    {
        id: 9,
        src: cateringBuffet,
        title: 'Catering-Buffet',
        category: 'Catering',
        description: 'Köstliche Speisen für Ihre Gäste',
    },
];

// Image Metadata Helper
export const getImageMetadata = (imagePath: string) => {
    return (IMAGE_METADATA as Record<string, any>)[imagePath] || {
        alt: 'Event-ly Eventausstattung',
        title: 'Event-ly',
    };
};
