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
  description?: string;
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
  name: string;
  description: string;
  shortText: string; // Kurzbeschreibung für Cards
  imageName: string;
  imageDisplayName?: string; // Beschreibender Name für das Bild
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

export interface FoodCategory {
  id: string;
  name: string;
  dish?: boolean;
}

export interface Unit {
  id: string;
  shortName: string;
  name: string;
}

export interface IngredientPrice {
  id?: string;
  price: number;
  quantity: number; // Eingekaufte Menge
  unit: Unit; // Einheit der eingekauften Menge
  pricePerKilo: number; // Automatisch berechneter Preis pro 1000g
  date: Date; // Datum des Preises
  provider: string; // Anbieter
}

export interface NutritionalValues {
  energy: number; // kcal pro 100g
  protein: number; // g pro 100g
  carbohydrates: number; // g pro 100g
  fat: number; // g pro 100g
  fiber?: number; // g pro 100g
  sugar?: number; // g pro 100g
  salt?: number; // g pro 100g
  saturatedFat?: number; // g pro 100g
}

export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
  unit: Unit; // Basis-Einheit (normalerweise Gramm)
  quantity: number; // Aktuelle Menge in der Basis-Einheit
  bio: boolean;
  allergens: Allergen[];
  additives: Additive[];
  nutritionalValues?: NutritionalValues;
  prices: IngredientPrice[];
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Additive {
  id: string;
  name: string;
  description?: string;
}

export interface Allergen {
  id: string;
  name: string;
  description?: string;
}

export interface RecipeIngredientRecipe {
  id?: string;
  recipe?: Recipe;
  quantity: number;
  unit: Unit;
  cost?: number;
}

export interface RecipeIngredient {
  id?: string;
  ingredient?: Ingredient;
  quantity: number;
  unit: Unit;
  cost?: number;
}

export interface RecipePortion {
  id?: string;
  quantity: number;
  unit: Unit;
}

export interface RecipeCalculation {
  id?: string;
  label: string; // Name der Kalkulation (z.B. "Variante A", "Mit Bio-Zutaten")

  // Gesamte Werte
  costOfGoods: number; // Wareneinsatz in € (gesamt)
  sellingPrice: number; // Verkaufspreis in € (gesamt)
  grossMargin: number; // Bruttomarge in € (gesamt)
  grossMarginPercent: number; // Bruttomarge in % 
  fixedCosts: number; // Fixkosten in € (gesamt)
  contributionMargin: number; // Deckungsbeitrag in € (gesamt)
  netMargin: number; // Netto Marge in € (gesamt)
  netMarginPercent: number; // Netto Marge in %

  // Pro Portion Werte
  portionSize: number; // Gewählte Portionsgröße
  portionUnit: Unit; // Einheit der Portion
  portionsCount: number; // Anzahl Portionen aus Gesamtmenge
}

export interface Recipe {
  id: string;
  title: string;
  description?: string;
  imageName?: string;
  galleryImages?: ProductImage[];
  instructions?: string; // Rezeptanleitung
  notes?: string; // Hinweise

  // Zutaten
  ingredients: RecipeIngredient[];
  ingredientRecipes: RecipeIngredientRecipe[];

  // Mengen und Portionen
  totalQuantity: number;
  estimatedTime: number;
  baseUnit: Unit;
  portions: RecipePortion[];

  // Zusatzstoffe und Allergene
  additives: Additive[];
  allergens: Allergen[];

  // Kalkulationen
  calculations: RecipeCalculation[];

  // Metadaten
  category?: RecipeCategory;
  active: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// ============================================================================
// CATERING TYPES
// ============================================================================

export type PersonType = 'men' | 'women' | 'children';
export type CateringType = 'buffet' | 'menu' | 'fingerfood' | 'flying-buffet' | 'grill-buffet' | 'cold-buffet' | 'warm-buffet';
export type DietaryRestriction = 'vegetarian' | 'vegan' | 'halal' | 'kosher' | 'gluten-free' | 'lactose-free' | 'nut-free';

export interface PersonCount {
  men: number;
  women: number;
  children: number;
}

export interface CateringEvent {
  occasion: string;
  date: Date;
  location: string;
  duration: number; // in hours
}

export interface CateringGeneralInfo {
  event: CateringEvent;
  personCount: PersonCount;
  hasBudget: boolean;
  budget?: number;
}

export interface CateringFood {
  cateringType: CateringType;
  culinaryWishes?: string;
  theme?: string;
  dietaryRestrictions: DietaryRestriction[];
  beverages: {
    alcoholic: boolean;
    nonAlcoholic: boolean;
    coffee: boolean;
    water: boolean;
  };
  receptionDrinks: boolean;
  midnightSnack: boolean;
}

export interface CateringLogistics {
  setupResponsibility: 'client' | 'catering' | 'shared';
  needsTableware: boolean;
  needsFurniture: boolean;
  hasKitchen: boolean;
  needsMobileKitchen: boolean;
  deliveryNotes?: string;
}

export interface CateringPortionConfig {
  id: string;
  cateringType: CateringType;
  category: FoodCategory;
  portions: {
    men: number;
    women: number;
    children: number;
  };
  unit: Unit;
}

export interface RecipeWarning {
  type: 'allergen' | 'dietary' | 'unavailable' | 'attention';
  severity: 'low' | 'medium' | 'high';
  message: string;
  reason: string;
}

export interface CateringRecipeSelection {
  recipe: Recipe;
  selectedQuantity: number;
  calculatedQuantity: number;
  warnings: RecipeWarning[];
  usability: 'unusable' | 'attention' | 'usable';
  totalCost: number;
  costPerPortion: number;
  calculation?: any; // Selected price calculation from recipe
}

export interface CateringPlan {
  id: string;
  name: string;
  generalInfo: CateringGeneralInfo;
  food: CateringFood;
  logistics: CateringLogistics;
  selectedRecipes: CateringRecipeSelection[];
  totalCost: number;
  costPerPerson: number;
  budgetCompliance: {
    withinBudget: boolean;
    overBudgetBy?: number;
    percentage: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface RecipeCategory {
  id: string;
  name: string;
  description?: string;
}

export interface IngredientCategory {
  id: string;
  name: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface CateringConfig {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  allergens?: string[];
  additives?: string[];
}