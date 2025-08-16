
import ProductGrid from "../components/ProductGrid";
import { ALL_PRODUCTS } from "../data/products";

export default function PromotionsPage() {
    const promos = ALL_PRODUCTS.filter(p => p.promotion);
    return (
        <section className="space-y-6">
            <header>
                <h1 className="text-2xl font-semibold text-neutral-dark">Promocje</h1>
                <p className="text-sm text-neutral">Aktualne okazje i rabaty.</p>
            </header>
            <ProductGrid products={promos} emptyState="Brak promocji." onAddToCart={(id) => console.log("ADD", id)} />
        </section>
    );
}
