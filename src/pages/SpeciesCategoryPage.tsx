import { useParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import { ALL_PRODUCTS } from "../data/products";

export default function SpeciesCategoryPage() {
    const { species, category } = useParams<{ species: string; category: string }>();
    const list = ALL_PRODUCTS.filter(p =>
        (!species || p.species === species) && (!category || p.category === category)
    );

    return (
        <section className="space-y-6">
            <header>
                <h1 className="text-2xl font-semibold text-neutral-dark">
                    {(species ?? "").toUpperCase()} • {(category ?? "").toUpperCase()}
                </h1>
                <p className="text-sm text-neutral">Produkty dopasowane do kategorii.</p>
            </header>
            <ProductGrid products={list} emptyState="Nie znaleziono produktów w tej kategorii." onAddToCart={(id) => console.log("ADD", id)} />
        </section>
    );
}
