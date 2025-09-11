export default function QuantityInput({
    value, onChange, min = 1, max = 99,
}: { value: number; onChange: (n: number) => void; min?: number; max?: number }) {
    return (
        <div className="inline-flex items-center rounded-xl border border-neutral/30 bg-white">
            <button
                type="button"
                className="px-3 py-2 text-neutral hover:text-neutral-dark disabled:opacity-40"
                onClick={() => onChange(Math.max(min, value - 1))}
                disabled={value <= min}
                aria-label="Zmniejsz ilość"
            >−</button>
            <input
                inputMode="numeric"
                className="w-12 appearance-none bg-transparent text-center text-sm outline-none"
                value={value}
                onChange={(e) => {
                    const n = Number(e.target.value.replace(/\D/g, "")) || min;
                    onChange(Math.min(Math.max(n, min), max));
                }}
                aria-label="Ilość"
            />
            <button
                type="button"
                className="px-3 py-2 text-neutral hover:text-neutral-dark disabled:opacity-40"
                onClick={() => onChange(Math.min(max, value + 1))}
                disabled={value >= max}
                aria-label="Zwiększ ilość"
            >+</button>
        </div>
    );
}
