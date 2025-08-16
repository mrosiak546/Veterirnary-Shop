import type { Product } from "../data/products";
import ProductCard from "./ProductCard";

type ProductGridProps = {
    products: Product[];
    onAddToCart: (productId: string) => void;
    emptyState: string; // Dodaj tę linię
};

export default function ProductGrid({ products, onAddToCart, emptyState }: ProductGridProps) {
    if (products.length === 0) {
        return <div className="text-neutral text-center py-8">{emptyState}</div>;
    }

    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
                <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
            ))}
        </div>
    );
}
