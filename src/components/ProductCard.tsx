import { Link } from "react-router-dom";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/money";
import { useCart } from "./cart/CartContext";

type Props = {
    product: Product;
    onAddToCart?: (productId: string) => void;
};

export default function ProductCard({ product }: Props) {
    const { add } = useCart();
    return (
        <div className="group flex flex-col overflow-hidden rounded-2xl border border-neutral/30 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <Link to={`/produkt/${product.id}`} className="aspect-square w-full overflow-hidden bg-neutral-light">
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </Link>

            <div className="flex flex-1 flex-col p-4">
                <Link to={`/produkt/${product.id}`} className="text-sm font-semibold text-neutral-dark group-hover:text-primary-dark">
                    {product.name}
                </Link>
                <p className="mt-2 text-lg font-bold text-primary-dark">
                    {formatPrice(product.price)}
                </p>

                <div className="mt-auto pt-4">
                    <button
                        onClick={() => add(product)}
                        className="w-full rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        Dodaj do koszyka
                    </button>
                </div>
            </div>
        </div>
    );
}
