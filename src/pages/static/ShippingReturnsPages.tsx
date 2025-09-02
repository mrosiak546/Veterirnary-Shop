import StaticPage from "../../layouts/StaticPage";
export default function ShippingReturnsPage() {
    return (
        <StaticPage
            title="Dostawa i zwroty"
            subtitle="Szybka wysyłka, jasne zasady zwrotów i reklamacji."
        >
            <div className="space-y-6 text-sm text-neutral">
                <section className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-neutral/20 bg-white p-4">
                        <h3 className="text-sm font-semibold text-neutral-dark">Metody dostawy</h3>
                        <ul className="mt-2 list-disc pl-5">
                            <li>Kurier (1–2 dni robocze)</li>
                            <li>Paczkomat InPost</li>
                        </ul>
                    </div>
                    <div className="rounded-xl border border-neutral/20 bg-white p-4">
                        <h3 className="text-sm font-semibold text-neutral-dark">Koszty</h3>
                        <ul className="mt-2 list-disc pl-5">
                            <li>Od 12,99 zł — w zależności od przewoźnika</li>
                            <li>Darmowa dostawa od 199 zł</li>
                        </ul>
                    </div>
                </section>

                <section className="rounded-xl border border-neutral/20 bg-white p-4">
                    <h3 className="text-sm font-semibold text-neutral-dark">Zwroty (14 dni)</h3>
                    <ol className="mt-2 list-decimal pl-5">
                        <li>Wypełnij formularz zwrotu lub napisz do nas.</li>
                        <li>Odeślij towar w oryginalnym opakowaniu.</li>
                        <li>Zwrot środków w ciągu 14 dni od otrzymania przesyłki.</li>
                    </ol>
                </section>

                <section className="rounded-xl border border-neutral/20 bg-white p-4">
                    <h3 className="text-sm font-semibold text-neutral-dark">Reklamacje</h3>
                    <p className="mt-2">Zgłoszenia: kontakt@sklep-weterynaryjny.pl. Prosimy o zdjęcia oraz numer zamówienia.</p>
                </section>
            </div>
        </StaticPage>
    );
}
