import StaticPage from "../../layouts/StaticPage";
export default function TermsPage() {
    return (
        <StaticPage title="Regulamin sklepu" subtitle="Zasady zakupów, płatności, dostaw oraz odpowiedzialności">
            <section className="space-y-6">
                {/* Hero / nagłówek */}
                <header className="rounded-2xl border border-neutral/20 bg-gradient-to-br from-primary/10 via-white to-neutral-light p-6">
                    <h1 className="text-2xl font-semibold text-neutral-dark">Regulamin sklepu</h1>
                    <p className="mt-2 text-sm text-neutral">
                        Zasady zakupów, płatności, dostaw oraz odpowiedzialności. Poniższy dokument
                        stanowi integralną część umowy zawieranej między Klientem a Sklepem.
                    </p>
                </header>

                {/* Layout z nawigacją boczną */}
                <div className="grid gap-6 lg:grid-cols-[1fr,280px]">
                    {/* Treść */}
                    <div className="space-y-6">
                        {/* 1 */}
                        <section className="rounded-2xl border border-neutral/20 bg-white p-6">
                            <h2 className="text-lg font-semibold text-neutral-dark">1. Postanowienia ogólne</h2>
                            <div className="mt-3 space-y-2 text-sm text-neutral">
                                <p>1.1. Sklep internetowy działa na zasadach określonych w niniejszym Regulaminie.</p>
                                <p>1.2. Złożenie zamówienia oznacza akceptację treści Regulaminu.</p>
                                <p>1.3. Sprzedawcą jest <span className="font-medium text-neutral-dark">Nazwa Firmy sp. z o.o.</span>, ul. Zwierzakowa 10, 00-000 Miasto.</p>
                                <p>1.4. Kontakt: <a className="text-primary-dark underline" href="mailto:kontakt@sklep-weterynaryjny.pl">kontakt@sklep-weterynaryjny.pl</a>, +48 123 456 789.</p>
                            </div>
                        </section>

                        {/* 2 */}
                        <section className="rounded-2xl border border-neutral/20 bg-white p-6">
                            <h2 className="text-lg font-semibold text-neutral-dark">2. Zamówienia i zawarcie umowy</h2>
                            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-neutral">
                                <li>Zamówienia można składać 24/7 poprzez stronę sklepu.</li>
                                <li>Umowa sprzedaży zostaje zawarta z chwilą potwierdzenia zamówienia przez sklep (e-mail).</li>
                                <li>Dokument sprzedaży (paragon/faktura) jest wystawiany elektronicznie i udostępniany klientowi.</li>
                                <li>Sklep może odmówić realizacji zamówienia w uzasadnionych przypadkach (np. brak płatności).</li>
                            </ul>
                        </section>

                        {/* 3 */}
                        <section className="rounded-2xl border border-neutral/20 bg-white p-6">
                            <h2 className="text-lg font-semibold text-neutral-dark">3. Ceny i płatności</h2>
                            <div className="mt-3 grid gap-4 sm:grid-cols-2">
                                <div className="rounded-xl border border-neutral/20 bg-neutral-light p-4">
                                    <h3 className="text-sm font-semibold text-neutral-dark">Ceny</h3>
                                    <ul className="mt-2 list-disc pl-5 text-sm text-neutral">
                                        <li>Wszystkie ceny podane są w PLN i zawierają VAT.</li>
                                        <li>Cena widoczna w momencie składania zamówienia jest ceną ostateczną.</li>
                                    </ul>
                                </div>
                                <div className="rounded-xl border border-neutral/20 bg-neutral-light p-4">
                                    <h3 className="text-sm font-semibold text-neutral-dark">Metody płatności</h3>
                                    <ul className="mt-2 list-disc pl-5 text-sm text-neutral">
                                        <li>Szybkie przelewy online / BLIK / karta</li>
                                        <li>Za pobraniem (płatność przy odbiorze)</li>
                                        <li>Brak płatności w 48 h (online) → anulowanie zamówienia</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* 4 */}
                        <section className="rounded-2xl border border-neutral/20 bg-white p-6">
                            <h2 className="text-lg font-semibold text-neutral-dark">4. Dostawa</h2>
                            <div className="mt-3 grid gap-4 sm:grid-cols-2">
                                <div className="rounded-xl border border-neutral/20 p-4">
                                    <h3 className="text-sm font-semibold text-neutral-dark">Terminy</h3>
                                    <p className="mt-2 text-sm text-neutral">Wysyłka zwykle w ciągu 24–48 h od zaksięgowania płatności.</p>
                                </div>
                                <div className="rounded-xl border border-neutral/20 p-4">
                                    <h3 className="text-sm font-semibold text-neutral-dark">Metody</h3>
                                    <ul className="mt-2 list-disc pl-5 text-sm text-neutral">
                                        <li>Kurier</li>
                                        <li>Paczkomat InPost</li>
                                        <li>Darmowa dostawa od 199 zł</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* 5 */}
                        <section className="rounded-2xl border border-neutral/20 bg-white p-6">
                            <h2 className="text-lg font-semibold text-neutral-dark">5. Odstąpienie od umowy i reklamacje</h2>
                            <div className="mt-3 space-y-4 text-sm text-neutral">
                                <div>
                                    <h3 className="text-sm font-semibold text-neutral-dark">Odstąpienie od umowy (14 dni)</h3>
                                    <ol className="mt-2 list-decimal space-y-1 pl-5">
                                        <li>Wypełnij formularz lub napisz do nas (e-mail/telefon).</li>
                                        <li>Odeślij towar w stanie nienaruszonym, w oryginalnym opakowaniu.</li>
                                        <li>Zwrot środków następuje do 14 dni od otrzymania przesyłki.</li>
                                    </ol>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-neutral-dark">Reklamacje</h3>
                                    <p className="mt-2">
                                        Zgłoszenia: <a className="text-primary-dark underline" href="mailto:kontakt@sklep-weterynaryjny.pl">kontakt@sklep-weterynaryjny.pl</a>.
                                        Dołącz numer zamówienia oraz zdjęcia. Reklamacje rozpatrujemy do 14 dni.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* 6 */}
                        <section className="rounded-2xl border border-neutral/20 bg-white p-6">
                            <h2 className="text-lg font-semibold text-neutral-dark">6. Dane osobowe i cookies</h2>
                            <p className="mt-3 text-sm text-neutral">
                                Dane przetwarzamy zgodnie z Polityką prywatności (RODO: art. 6 ust. 1 lit. b, c, f; w przypadku marketingu — lit. a).
                                Informacje o plikach cookies i analityce znajdują się w dokumencie „Polityka prywatności”.
                            </p>
                        </section>

                        {/* 7 */}
                        <section className="rounded-2xl border border-neutral/20 bg-white p-6">
                            <h2 className="text-lg font-semibold text-neutral-dark">7. Postanowienia końcowe</h2>
                            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-neutral">
                                <li>Regulamin może ulec zmianie; do zamówień stosuje się wersję z dnia ich złożenia.</li>
                                <li>W sprawach nieuregulowanych zastosowanie mają przepisy prawa polskiego.</li>
                            </ul>
                            <p className="mt-4 text-xs text-neutral">
                                * Tekst ma charakter wzorcowy. Przed publikacją skonsultuj regulamin z prawnikiem i dostosuj do swojej działalności.
                            </p>
                        </section>
                    </div>
                </div>
            </section>
        </StaticPage>
    )
}
