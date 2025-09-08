import { useEffect, useState } from 'react';
import type { Product } from '../types';

const apiUrl = import.meta.env.VITE_API_URL;

/**
 * Custom hook to fetch and manage products.
 * @returns {Object} - The products and loading state.
 */
export const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);

            const url = `${apiUrl}/products`;

            try {
                const response = await fetch(url);
                if (!response.ok) throw new Error('Network response was not ok');
                const result = await response.json();
                setProducts(result);
            } catch (err) {
                throw new Error(`Fetch error: ${err}`);
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []);

    const availableProducts = products.filter(product => product.available);

    return {
        availableProducts,
        loading,
    };
};

export const useProduct = ({ search }: { search: string | undefined }) => {
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);

            if (!search) {
                setLoading(false);
                return;
            }

            const url = `${apiUrl}/products/${search}`;

            try {
                const response = await fetch(url);
                if (!response.ok) throw new Error('Network response was not ok');
                const result = await response.json();
                setProduct(result);
            } catch (err) {
                throw new Error(`Fetch error: ${err}`);
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []);

    return {
        product,
        loading,
    };
};
