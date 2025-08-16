import React from "react";
import type { Product } from "../../data/products";

export type CartItem = { id: string; name: string; price: number; qty: number; image?: string };

type CartState = {
    items: CartItem[];
    add: (p: Product, qty?: number) => void;
    remove: (id: string) => void;
    clear: () => void;
    count: number; // suma sztuk
    total: number; // suma wartości
};

const CartCtx = React.createContext<CartState | null>(null);
const LS_KEY = "cart:v1";

function load(): CartItem[] {
    try { return JSON.parse(localStorage.getItem(LS_KEY) || "[]"); } catch { return []; }
}
function save(items: CartItem[]) {
    localStorage.setItem(LS_KEY, JSON.stringify(items));
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = React.useState<CartItem[]>(() => load());

    React.useEffect(() => { save(items); }, [items]);

    const add: CartState["add"] = (p, qty = 1) => {
        setItems(prev => {
            const i = prev.findIndex(x => x.id === p.id);
            if (i >= 0) {
                const next = [...prev];
                next[i] = { ...next[i], qty: next[i].qty + qty };
                return next;
            }
            return [...prev, { id: p.id, name: p.name, price: p.price, qty, image: p.image }];
        });
    };

    const remove: CartState["remove"] = (id) => setItems(prev => prev.filter(i => i.id !== id));
    const clear: CartState["clear"] = () => setItems([]);

    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + i.qty * i.price, 0);

    const value: CartState = { items, add, remove, clear, count, total };
    return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
    const ctx = React.useContext(CartCtx);
    if (!ctx) throw new Error("useCart must be used within <CartProvider>");
    return ctx;
}
