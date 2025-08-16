import ProductGrid from "../components/ProductGrid";
import { ALL_PRODUCTS } from "../data/products";

export default function ShopPage() {
    return (
        <section className="space-y-6">
            <header>
                <h1 className="text-2xl font-semibold text-neutral-dark">Sklep</h1>
                <p className="text-sm text-neutral">Przeglądaj wszystkie produkty.</p>
            </header>
            <ProductGrid products={ALL_PRODUCTS} emptyState="Brak produktów." onAddToCart={(id) => console.log("ADD", id)} />
        </section>
    );
}
