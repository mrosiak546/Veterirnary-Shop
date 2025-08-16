import { useCart } from "./CartContext";
import { formatPrice } from "../../utils/money";

type MiniCartProps = {
    isOpen: boolean;
    onClose: () => void;
};

export default function MiniCart({ isOpen, onClose }: MiniCartProps) {
    const { items, remove, clear, total } = useCart();

    return (
        <>
            {/* Tło */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                    onClick={onClose}
                />
            )}

            {/* Panel */}
            <aside
                className={`fixed top-0 right-0 z-50 h-full w-80 max-w-[90%] transform bg-white shadow-xl transition-transform duration-300
                ${isOpen ? "translate-x-0" : "translate-x-full"} overflow-hidden flex flex-col`}
            >
                <header className="flex items-center justify-between border-b border-neutral/20 px-4 py-3">
                    <h2 className="text-lg font-semibold text-neutral-dark">Twój koszyk</h2>
                    <button
                        onClick={onClose}
                        className="rounded-md p-1 text-neutral hover:bg-neutral-light"
                        aria-label="Zamknij koszyk"
                    >
                        ✕
                    </button>
                </header>

                <div className="flex h-full flex-col">
                    {/* Lista produktów */}
                    <div className="flex-1 overflow-y-auto px-4 py-3">
                        {items.length === 0 ? (
                            <p className="text-sm text-neutral">Koszyk jest pusty.</p>
                        ) : (
                            <ul className="space-y-3">
                                {items.map((item) => (
                                    <li key={item.id} className="flex gap-3 border-b border-neutral/20 pb-3">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-16 w-16 rounded-md object-cover"
                                        />
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-neutral-dark">{item.name}</p>
                                            <p className="text-xs text-neutral">
                                                {item.qty} × {formatPrice(item.price)}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => remove(item.id)}
                                            className="text-xs text-red-500 hover:underline"
                                        >
                                            Usuń
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Podsumowanie PRZYKLEJONE DO DOŁU */}
                    <div
                        className="sticky bottom-0 border-t border-neutral/20 bg-white p-4 space-y-3"
                        style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 0.5rem)" }}
                    >
                        <div className="flex justify-between text-sm font-medium">
                            <span>Suma:</span>
                            <span>{formatPrice(total)}</span>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={clear}
                                className="w-1/2 rounded-xl border border-neutral/30 px-3 py-2 text-sm hover:border-primary"
                            >
                                Wyczyść
                            </button>
                            <button
                                className="w-1/2 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
                            >
                                Do kasy
                            </button>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
