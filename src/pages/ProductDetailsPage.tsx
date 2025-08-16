import { useParams, Link } from "react-router-dom";
import { ALL_PRODUCTS } from "../data/products";
import { formatPrice } from "../utils/money";
import { useCart } from "../components/cart/CartContext";

export default function ProductDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const product = ALL_PRODUCTS.find(p => p.id === id);
    const { add } = useCart();

    if (!product) {
        return (
            <div className="rounded-2xl border border-neutral/30 bg-white p-8 text-sm text-neutral">
                Nie znaleziono produktu. <Link to="/sklep" className="text-primary-dark underline">Wróć do sklepu</Link>
            </div>
        );
    }

    return (
        <section className="grid gap-8 md:grid-cols-2">
            {/* Galeria (na razie jedno zdjęcie) */}
            <div className="overflow-hidden rounded-2xl border border-neutral/30 bg-white">
                <img src={product.image} alt={product.name} className="w-full object-cover" />
            </div>

            {/* Informacje */}
            <div>
                <nav className="mb-4 text-xs text-neutral">
                    <Link to="/">Strona główna</Link>
                    <span className="px-2">/</span>
                    <Link to="/sklep">Sklep</Link>
                    {product.species && product.category && (
                        <>
                            <span className="px-2">/</span>
                            <Link to={`/${product.species}/${product.category}`}>Kategoria</Link>
                        </>
                    )}
                </nav>

                <h1 className="text-2xl font-semibold text-neutral-dark">{product.name}</h1>
                <p className="mt-3 text-2xl font-bold text-primary-dark">
                    {formatPrice(product.price)}
                </p>

                <p className="mt-4 text-sm text-neutral">
                    Krótki opis produktu (placeholder). Tutaj dodamy skład, dawkowanie, cechy itp.
                </p>

                <div className="mt-6 flex gap-3">
                    <button
                        className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary"
                        onClick={() => add(product)}
                    >
                        Dodaj do koszyka
                    </button>
                    <button
                        className="rounded-xl border border-neutral/30 bg-white px-5 py-2.5 text-sm font-semibold hover:border-primary"
                        onClick={() => console.log("BUY_NOW", product.id)}
                    >
                        Kup teraz
                    </button>
                </div>
            </div>

            {/* Sekcja opisu / specyfikacji */}
            <div className="md:col-span-2 rounded-2xl border border-neutral/30 bg-white p-6">
                <h2 className="text-lg font-semibold text-neutral-dark">Opis</h2>
                <p className="mt-2 text-sm text-neutral">
                    To jest opis szczegółowy (mock). W realu pobierzemy go z API / CMS.
                </p>
            </div>
        </section>
    );
}
