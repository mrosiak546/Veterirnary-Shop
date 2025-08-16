export default function ContactPage() {
    return (
        <section className="space-y-6 ">
            <header>
                <h1 className="text-2xl font-semibold text-neutral-dark">Kontakt</h1>
                <p className="text-sm text-neutral">Masz pytania? Napisz do nas.</p>
            </header>

            <form className="grid gap-4 rounded-2xl border border-neutral/30 bg-white p-6 max-w-xl">
                <label className="grid gap-1">
                    <span className="text-sm text-neutral-dark">Imię i nazwisko</span>
                    <input className="rounded-xl border border-neutral/30 px-3 py-2" />
                </label>
                <label className="grid gap-1">
                    <span className="text-sm text-neutral-dark">E‑mail</span>
                    <input type="email" className="rounded-xl border border-neutral/30 px-3 py-2" />
                </label>
                <label className="grid gap-1">
                    <span className="text-sm text-neutral-dark">Wiadomość</span>
                    <textarea rows={5} className="rounded-xl border border-neutral/30 px-3 py-2" />
                </label>
                <button className="w-full rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark">
                    Wyślij
                </button>
            </form>
        </section>
    );
}
