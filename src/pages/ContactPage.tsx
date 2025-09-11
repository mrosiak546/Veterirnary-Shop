import React from "react";
type FormState = {
    name: string;
    email: string;
    subject: string;
    message: string;
    phone?: string;
    consent: boolean;
};

export default function ContactPage() {
    const [form, setForm] = React.useState<FormState>({
        name: "",
        email: "",
        subject: "",
        message: "",
        phone: "",
        consent: false,
    });
    const [errors, setErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
    const [sent, setSent] = React.useState(false);
    const [submitting, setSubmitting] = React.useState(false);

    React.useEffect(() => {
        document.title = "Kontakt – Nazwa Sklepu";
    }, []);

    function validate(values: FormState) {
        const e: Partial<Record<keyof FormState, string>> = {};
        if (!values.name.trim()) e.name = "Podaj imię i nazwisko.";
        if (!values.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Podaj poprawny adres e-mail.";
        if (!values.subject.trim()) e.subject = "Wybierz temat wiadomości.";
        if (values.message.trim().length < 10) e.message = "Wiadomość musi mieć min. 10 znaków.";
        if (!values.consent) e.consent = "Wymagana zgoda na kontakt zwrotny.";
        return e;
    }

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        const eMap = validate(form);
        setErrors(eMap);
        if (Object.keys(eMap).length) return;

        setSubmitting(true);
        try {
            // Tu podepniesz API (fetch/axios). Na razie symulacja:
            await new Promise((r) => setTimeout(r, 900));
            setSent(true);
            setForm({ name: "", email: "", subject: "", message: "", phone: "", consent: false });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className="space-y-6">
            {/* HERO */}
            <header className="rounded-2xl border border-neutral/20 bg-gradient-to-br from-primary/10 via-white to-neutral-light p-6">
                <h1 className="text-2xl font-semibold text-neutral-dark">Kontakt</h1>
                <p className="mt-2 text-sm text-neutral">
                    Masz pytania o zamówienie, produkty lub zwroty? Napisz do nas — odpowiadamy zwykle w 24h.
                </p>
            </header>

            {/* GŁÓWNY LAYOUT */}
            <div className="grid gap-6 lg:grid-cols-[minmax(320px,1fr),minmax(280px,380px)]">
                {/* FORMULARZ */}
                <div className="rounded-2xl border border-neutral/30 bg-white p-6">
                    {sent && (
                        <div className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                            Dziękujemy! Wiadomość została wysłana. Skontaktujemy się z Tobą najszybciej jak to możliwe.
                        </div>
                    )}

                    <form onSubmit={onSubmit} noValidate className="grid gap-4">
                        {/* Imię i nazwisko */}
                        <label className="grid gap-1">
                            <span className="text-sm text-neutral-dark">Imię i nazwisko *</span>
                            <input
                                className={`rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 ${errors.name ? "border-red-300 ring-red-200" : "border-neutral/30 focus:ring-primary/40"
                                    }`}
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                autoComplete="name"
                            />
                            {errors.name && <span className="text-xs text-red-600">{errors.name}</span>}
                        </label>

                        {/* E-mail i telefon obok siebie na szerokich */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            <label className="grid gap-1">
                                <span className="text-sm text-neutral-dark">E-mail *</span>
                                <input
                                    type="email"
                                    className={`rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 ${errors.email ? "border-red-300 ring-red-200" : "border-neutral/30 focus:ring-primary/40"
                                        }`}
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    autoComplete="email"
                                />
                                {errors.email && <span className="text-xs text-red-600">{errors.email}</span>}
                            </label>

                            <label className="grid gap-1">
                                <span className="text-sm text-neutral-dark">Telefon (opcjonalnie)</span>
                                <input
                                    type="tel"
                                    className="rounded-xl border border-neutral/30 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/40"
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    autoComplete="tel"
                                />
                            </label>
                        </div>

                        {/* Temat */}
                        <label className="grid gap-1">
                            <span className="text-sm text-neutral-dark">Temat *</span>
                            <select
                                className={`rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 ${errors.subject ? "border-red-300 ring-red-200" : "border-neutral/30 focus:ring-primary/40"
                                    }`}
                                value={form.subject}
                                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                            >
                                <option value="">Wybierz temat...</option>
                                <option value="order">Moje zamówienie</option>
                                <option value="product">Pytanie o produkt</option>
                                <option value="returns">Zwrot / reklamacja</option>
                                <option value="other">Inne</option>
                            </select>
                            {errors.subject && <span className="text-xs text-red-600">{errors.subject}</span>}
                        </label>

                        {/* Wiadomość */}
                        <label className="grid gap-1">
                            <span className="text-sm text-neutral-dark">Wiadomość *</span>
                            <textarea
                                rows={6}
                                className={`rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 ${errors.message ? "border-red-300 ring-red-200" : "border-neutral/30 focus:ring-primary/40"
                                    }`}
                                value={form.message}
                                onChange={(e) => setForm({ ...form, message: e.target.value })}
                            />
                            {errors.message && <span className="text-xs text-red-600">{errors.message}</span>}
                        </label>

                        {/* Zgoda */}
                        <label className="mt-2 flex items-start gap-2">
                            <input
                                type="checkbox"
                                className={`mt-0.5 h-4 w-4 rounded border ${errors.consent ? "border-red-300" : "border-neutral/40"
                                    }`}
                                checked={form.consent}
                                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                            />
                            <span className="text-xs text-neutral">
                                Wyrażam zgodę na kontakt zwrotny w sprawie wysłanego zgłoszenia. Szczegóły w{" "}
                                <a href="/polityka-prywatnosci" className="text-primary-dark underline">Polityce prywatności</a>.
                            </span>
                        </label>
                        {errors.consent && <span className="text-xs text-red-600">{errors.consent}</span>}

                        {/* Submit */}
                        <div className="pt-2">
                            <button
                                disabled={submitting}
                                className="w-full rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-60"
                            >
                                {submitting ? "Wysyłanie..." : "Wyślij wiadomość"}
                            </button>
                        </div>
                    </form>
                </div>

                {/* PANEL INFORMACYJNY */}
                <aside className="space-y-4">
                    <div className="rounded-2xl border border-neutral/20 bg-white p-5">
                        <h3 className="text-sm font-semibold text-neutral-dark">Dane kontaktowe</h3>
                        <ul className="mt-3 space-y-2 text-sm text-neutral">
                            <li><strong>E-mail:</strong> kontakt@sklep-weterynaryjny.pl</li>
                            <li><strong>Telefon:</strong> +48 123 456 789</li>
                            <li><strong>Adres:</strong> ul. Zwierzakowa 10, 00-000 Miasto</li>
                            <li><strong>Godziny:</strong> pn–pt 9:00–17:00</li>
                        </ul>
                    </div>

                    <div className="rounded-2xl border border-neutral/20 bg-white p-0 overflow-hidden">
                        {/* Placeholder mapy/zdjęcia — możesz podmienić na <iframe> Google Maps */}
                        <div className="h-44 w-full bg-neutral-light grid place-items-center text-sm text-neutral">
                            Mapa / zdjęcie lokalu
                        </div>
                        <div className="p-4 text-xs text-neutral">
                            Parking dostępny od ul. Zwierzakowej. Wejście od strony parku.
                        </div>
                    </div>

                    <div className="rounded-2xl border border-neutral/20 bg-white p-5">
                        <h3 className="text-sm font-semibold text-neutral-dark">Najczęstsze sprawy</h3>
                        <ul className="mt-3 space-y-2 text-sm">
                            <li><a href="/dostawa-i-zwroty" className="text-primary-dark hover:underline">Dostawa i zwroty</a></li>
                            <li><a href="/najczestsze-pytania" className="text-primary-dark hover:underline">FAQ – szybkie odpowiedzi</a></li>
                            <li><a href="/regulamin" className="text-primary-dark hover:underline">Regulamin sklepu</a></li>
                        </ul>
                    </div>
                </aside>
            </div>
        </section>
    );
}