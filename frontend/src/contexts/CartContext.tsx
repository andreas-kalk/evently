import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';
import type { Product, ProductOption } from '../types';

export interface CartItemOption extends ProductOption {
    instanceId: string; // Eindeutige ID für jede Option-Instanz
}

export interface CartItem {
    product: Product;
    quantity: number;
    selectedOptions: CartItemOption[];
    id: string;
}

export interface ContactData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
}

export interface DateRange {
    startDate: Date | null;
    endDate: Date | null;
}

interface CartContextType {
    items: CartItem[];
    addToCart: (product: Product, quantity?: number, selectedOptions?: ProductOption[]) => void;
    removeFromCart: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    removeOptionFromItem: (itemId: string, optionInstanceId: string) => void;
    clearCart: () => void;
    getTotalItems: () => number;
    isCartOpen: boolean;
    setCartOpen: (open: boolean) => void;
    getItemTotal: (item: CartItem) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

/**
 * Custom hook to access the cart context.
 * @returns {CartContextType} - The cart context values.
 */
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

interface CartProviderProps {
    children: ReactNode;
}

/**
 * Cart provider component.
 * 
 * @param {CartProviderProps} props - The component props.
 * @returns {JSX.Element} - The provider component.
 */
export const CartProvider = ({ children }: CartProviderProps) => {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isCartOpen, setCartOpen] = useState(false);

    const addToCart = (product: Product, quantity = 1, selectedOptions: ProductOption[] = []) => {
        // Konvertiere ProductOptions zu CartItemOptions mit eindeutigen instanceIds
        const cartItemOptions: CartItemOption[] = selectedOptions.map(option => ({
            ...option,
            instanceId: `${option.id}-${Date.now()}-${Math.random()}`
        }));

        setItems(prevItems => {
            const existingItem = prevItems.find(item =>
                item.product.id === product.id &&
                JSON.stringify(item.selectedOptions.map(opt => opt.id)) === JSON.stringify(selectedOptions.map(opt => opt.id))
            );

            if (existingItem) {
                return prevItems.map(item =>
                    item.product.id === product.id &&
                        JSON.stringify(item.selectedOptions.map(opt => opt.id)) === JSON.stringify(selectedOptions.map(opt => opt.id))
                        ? {
                            ...item,
                            quantity: item.quantity + quantity,
                            // Füge neue Option-Instanzen hinzu
                            selectedOptions: [...item.selectedOptions, ...cartItemOptions]
                        }
                        : item
                );
            } else {
                const newItem: CartItem = {
                    product,
                    quantity,
                    selectedOptions: cartItemOptions,
                    id: `${product.id}-${Date.now()}-${Math.random()}`
                };
                return [...prevItems, newItem];
            }
        });
        setCartOpen(true);
    };

    const removeFromCart = (itemId: string) => {
        setItems(prevItems => prevItems.filter(item => item.id !== itemId));
    };

    const updateQuantity = (itemId: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(itemId);
            return;
        }

        setItems(prevItems =>
            prevItems.map(item =>
                item.id === itemId ? { ...item, quantity } : item
            )
        );
    };

    const removeOptionFromItem = (itemId: string, optionInstanceId: string) => {
        setItems(prevItems =>
            prevItems.map(item =>
                item.id === itemId
                    ? {
                        ...item,
                        selectedOptions: item.selectedOptions.filter(option => option.instanceId !== optionInstanceId)
                    }
                    : item
            )
        );
    };

    const clearCart = () => {
        setItems([]);
    };

    const getTotalItems = () => {
        return items.reduce((total, item) => total + item.quantity, 0);
    };

    const getItemTotal = (item: any) => {
        const basePrice = item.product.prices.find((p: any) => p.defaultPrice)?.price || 0;
        let total = basePrice * item.quantity;
        item.selectedOptions.forEach((option: any) => {
            const optionPrice = option.prices.find((p: any) => p.defaultPrice)?.price || 0;
            total += optionPrice;
        });
        return total;
    };

    const value = {
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        removeOptionFromItem,
        clearCart,
        getTotalItems,
        isCartOpen,
        setCartOpen,
        getItemTotal
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
