export interface ProductOption {
    id: string;
    name: string;
    description: string;
    prices: ProductPrice[];
    required: boolean;
}

export interface PriceType {
    id: string;
    name: string;
    label: string;
}

export interface ProductCategory {
    id: string;
    name: string;
}

export interface ProductMetadata {
    title: string;
    description: string;
    url: string;
    imageUrl: string;
    keywords: string;
}

export interface ProductFeature {
    id: string;
    name: string;
}

export interface ProductImage {
    id: string;
    imageName: string;
    position: number;
}

export interface ProductPrice {
    id: string;
    price: number;
    defaultPrice: boolean;
    priceType: PriceType;
}

export interface ProductNote {
    id: string;
    type: string;
    title: string;
    note: string;
    index: number;
}

export interface Product {
    id: string;
    key: string;
    name: string;
    description: string;
    shortText: string; // Kurzbeschreibung für Cards
    imageName: string;
    galleryImages?: ProductImage[]; // Array für Bilderkarussel
    category: ProductCategory;
    available: boolean;
    weekendPrice?: any;
    dailyRate?: any;
    features?: ProductFeature[];
    condition?: any;
    options?: ProductOption[];
    createdAt?: any;
    updatedAt?: any;
    prices: ProductPrice[];
    notes: ProductNote[];
    metadata?: ProductMetadata;
}

export interface RentalRequest {
    id: string;
    productId: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    startDate: Date;
    endDate: Date;
    totalPrice: number;
    status: 'pending' | 'approved' | 'rejected' | 'completed';
    notes?: string;
    createdAt: Date;
}

export interface Contact {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
}

export interface RentalPeriod {
    startDate: Date;
    endDate: Date;
}

export interface RequestedProduct {
    productId: string;
    quantity: number;
    selectedOptions: string[];
}

export interface Request {
    contact: Contact;
    rentalPeriod: RentalPeriod;
    products: RequestedProduct[];
}