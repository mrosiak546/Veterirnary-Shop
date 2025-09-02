import { Link } from "react-router-dom"
export default function StaticPage({ title, subtitle, children }: { title: string, subtitle?: string, children: React.ReactNode }) {
    return (
        <section className="space-y-6">
            <header className="rounded-2xl border border-neutral/20 bg-gradient-to-br from-primary/10 via-white to-neutral-light p-6">
                <h1 className="text-2xl font-semibold text-neutral-dark">{title}</h1>
                {subtitle && <p className="mt-2 text-sm text-neutral">{subtitle}</p>}
            </header>

            <div className="grid gap-6 lg:grid-cols-[1fr,minmax(280px,340px)]">
                <article className="rounded-2xl border border-neutral/20 bg-white p-6">
                    {children}
                </article>

                <aside className="space-y-4">
                    {/* Contact card in bottom column */}
                    <div className="rounded-2xl border border-neutral/20 bg-white p-5">
                        <h3 className="text-sm font-semibold text-neutral-dark">Kontakt i wsparcie</h3>
                        <ul className="mt-3 space-y-2 text-sm text-neutral">
                            <li><strong>E-mail:</strong> kontakt@sklep-weterynaryjny.pl</li>
                            <li><strong>Telefon:</strong> +48 123 456 789 (pn–pt 9:00–17:00)</li>
                            <li><strong>Adres:</strong> ul. Zwierzakowa 10, 00-000 Miasto</li>
                        </ul>

                        <Link to={"/kontakt"} className="mt-4 inline-block rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark">Formularz kontaktowy</Link>
                    </div>

                    {/* Card with trust */}
                    <div className="rounded-2xl border border-neutral/20 bg-white p-5">
                        <h3 className="text-sm font-semibold text-neutral-dark">Dlaczego my</h3>
                        <ul className="mt-3 space-y-2 text-sm text-neutral">
                            <li>✅ Rekomendacje lekarzy wet.</li>
                            <li>✅ Sprawdzone marki premium</li>
                            <li>✅ Szybka wysyłka 24–48h</li>
                            <li>✅ Prosty zwrot do 14 dni</li>
                        </ul>
                    </div>
                </aside>
            </div>
        </section>
    )
}