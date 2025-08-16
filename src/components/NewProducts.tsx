import ProductGrid from "./ProductGrid";
import { HOME_NEW_PRODUCTS } from "../data/products";

export default function NewProducts() {
    return (
        <div>
            <h2 className="mb-4 text-xl font-semibold text-neutral-dark">Nowości w sklepie</h2>
            <ProductGrid products={HOME_NEW_PRODUCTS} emptyState="Brak nowości." onAddToCart={(id) => console.log("Dodano do koszyka:", id)} />
        </div>
    )
}