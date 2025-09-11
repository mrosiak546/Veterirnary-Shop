// src/pages/ProductDetailsPage.tsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { ALL_PRODUCTS } from "../data/products";
import { formatPrice } from "../utils/money";
import { useCart } from "../components/cart/CartContext";

import QuantityInput from "../components/product/QuantityInput";
import InfoCard from "../components/InfoCard";
import MediaGallery from "../components/product/MediaGallery";
import ProductCard from "../components/ProductCard";

function titleCase(s?: string) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}

export default function ProductDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const product = ALL_PRODUCTS.find((p) => p.id === id);
    const { add } = useCart();
    const [qty, setQty] = React.useState(1);

    React.useEffect(() => {
        if (product) document.title = `${product.name} – Nazwa Sklepu`;
    }, [product]);

    if (!product) {
        return (
            <div className="rounded-2xl border border-neutral/30 bg-white p-8 text-sm text-neutral">
                Nie znaleziono produktu.{" "}
                <Link to="/sklep" className="text-primary-dark underline">
                    Wróć do sklepu
                </Link>
            </div>
        );
    }

    const images =
        (product as any).images && Array.isArray((product as any).images) && (product as any).images.length > 0
            ? (product as any).images as string[]
            : [product.image, product.image, product.image];

    const sameCat = ALL_PRODUCTS.filter(
        (p) => p.id !== product.id && p.species === product.species && p.category === product.category
    );
    const sameSpecies = ALL_PRODUCTS.filter(
        (p) => p.id !== product.id && p.species === product.species && p.category !== product.category
    );
    const others = ALL_PRODUCTS.filter((p) => p.id !== product.id && p.species !== product.species);
    const related = [...sameCat, ...sameSpecies, ...others].slice(0, 4);

    const hasStock = (product as any).stock == null ? true : (product as any).stock > 0;
    const rating = (product as any).rating as number | undefined;
    const oldPrice = (product as any).oldPrice as number | undefined;

    return (
        <section className="space-y-8">
            {/* breadcrumbs */}
            <nav className="text-xs text-neutral">
                <Link to="/">Strona główna</Link>
                <span className="px-2">/</span>
                <Link to="/sklep">Sklep</Link>
                {product.species && product.category && (
                    <>
                        <span className="px-2">/</span>
                        <Link to={`/${product.species}/${product.category}`}>{titleCase(product.category)}</Link>
                    </>
                )}
                <span className="px-2">/</span>
                <span className="text-neutral-dark">{product.name}</span>
            </nav>

            {/* główny layout */}
            <div className="grid gap-8 md:grid-cols-2">
                {/* Galeria */}
                <MediaGallery images={images} />

                {/* Informacje i zakup */}
                <div className="space-y-5">
                    <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                            <h1 className="text-2xl font-semibold text-neutral-dark">{product.name}</h1>
                            <div className="flex flex-wrap items-center gap-2">
                                {product.species && (
                                    <span className="rounded-full bg-neutral-light px-2.5 py-0.5 text-xs text-neutral-dark">
                                        {titleCase(product.species)}
                                    </span>
                                )}
                                {product.category && (
                                    <span className="rounded-full bg-neutral-light px-2.5 py-0.5 text-xs text-neutral-dark">
                                        {titleCase(product.category)}
                                    </span>
                                )}
                                {product.promotion && (
                                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary-dark">
                                        Promocja
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Ocena */}
                        {rating != null && (
                            <div className="inline-flex items-center gap-1 text-xs text-neutral">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <svg
                                        key={i}
                                        viewBox="0 0 24 24"
                                        className={`h-4 w-4 ${i + 1 <= Math.round(rating) ? "text-primary" : "text-neutral"}`}
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z" />
                                    </svg>
                                ))}
                                <span>({rating.toFixed(1)})</span>
                            </div>
                        )}
                    </div>

                    {/* Cena */}
                    <div className="flex items-baseline gap-3">
                        <p className="text-2xl font-bold text-primary-dark">{formatPrice(product.price)}</p>
                        {oldPrice != null && oldPrice > product.price && (
                            <span className="text-sm text-neutral line-through opacity-80">
                                {formatPrice(oldPrice)}
                            </span>
                        )}
                    </div>

                    <p className="text-sm text-neutral">
                        Krótki opis produktu. Tu możesz dodać kluczowe korzyści (np. „Bogata w białko, bez zbóż,
                        z dodatkiem glukozaminy i chondroityny”).
                    </p>

                    {/* CTA + ilość */}
                    <div className="flex flex-wrap items-center gap-3">
                        <QuantityInput value={qty} onChange={setQty} />
                        <button
                            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                            onClick={() => add(product, qty)}
                            disabled={!hasStock}
                        >
                            {hasStock ? "Dodaj do koszyka" : "Niedostępny"}
                        </button>
                        <button
                            className="rounded-xl border border-neutral/30 bg-white px-5 py-2.5 text-sm font-semibold hover:border-primary disabled:opacity-50"
                            onClick={() => console.log("BUY_NOW", product.id, "qty", qty)}
                            disabled={!hasStock}
                        >
                            Kup teraz
                        </button>
                    </div>

                    {/* „zaufanie” i logistyka */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <InfoCard title="Dostępność">
                            {hasStock ? (
                                <>W magazynie{(product as any).stock ? ` • ${(product as any).stock} szt.` : ""} • wysyłka w 24–48 h</>
                            ) : (
                                <>Chwilowo niedostępny</>
                            )}
                        </InfoCard>
                        <InfoCard title="Dostawa i zwroty">
                            Darmowa dostawa od 199 zł • Zwrot do 14 dni
                        </InfoCard>
                        <InfoCard title="Gwarancja jakości">
                            Produkty rekomendowane przez specjalistów weterynarii.
                        </InfoCard>
                        <InfoCard title="Płatności">
                            Szybkie przelewy / karta / BLIK / pobranie.
                        </InfoCard>
                    </div>
                </div>
            </div>

            {/* Opis i cechy */}
            <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-neutral/30 bg-white p-6">
                    <h2 className="text-lg font-semibold text-neutral-dark">Opis</h2>
                    <div className="mt-2 space-y-2 text-sm text-neutral">
                        <p>
                            To jest rozszerzony opis produktu (mock). W realnym projekcie treść pobierzesz z CMS lub API.
                            Opisz główne składniki, działanie, sugerowane zastosowania i dawkowanie.
                        </p>
                        <p>
                            Przykład: „Karma pełnoporcjowa z kurczakiem i ryżem, odpowiednia dla psów o wrażliwym układzie
                            pokarmowym. Wzbogacona o prebiotyki i omega-3 dla zdrowej sierści i skóry”.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-neutral/30 bg-white p-6">
                    <h2 className="text-lg font-semibold text-neutral-dark">Cechy produktu</h2>
                    <ul className="mt-2 list-disc pl-5 text-sm text-neutral">
                        <li>Bez sztucznych barwników i konserwantów</li>
                        <li>Źródło wysokostrawnego białka</li>
                        <li>Wspiera stawy (glukozamina + chondroityna)</li>
                        <li>Dla dorosłych zwierząt danej kategorii</li>
                    </ul>
                </div>
            </div>

            {/* Produkty powiązane */}
            {related.length > 0 && (
                <div className="space-y-3">
                    <h2 className="text-lg font-semibold text-neutral-dark">Produkty powiązane</h2>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {related.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
