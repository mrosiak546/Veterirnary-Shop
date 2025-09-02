import StaticPage from "../../layouts/StaticPage"
export default function PrivacyPage() {
    return (
        <StaticPage title="Polityka prywatności" subtitle="Jak zbierzamy, przetwarzamy i chronimy Twoje dane">
            <div className="space-y-6 text-sm text-neutral">
                <section>
                    <h3 className="text-base font-semibold text-neutral-dark">Administrator danych</h3>
                    <p>Administratorem jest Nazwa Firmy sp. z o.o., ul. Zwierzakowa 10, 00-000 Miasto. Kontakt: kontakt@sklep-weterynaryjny.pl.</p>
                </section>

                <section>
                    <h3 className="text-base font-semibold text-neutral-dark">Zakres i cele przetwarzania</h3>
                    <ul className="mt-2 list-disc pl-5">
                        <li>Realizacja zamówień i obsługa klienta</li>
                        <li>Obsługa konta użytkownika</li>
                        <li>Rozliczenia księgowe i podatkowe</li>
                        <li>Komunikacja marketingowa (za zgodą)</li>
                    </ul>
                </section>

                <section>
                    <h3 className="text-base font-semibold text-neutral-dark">Podstawa prawna</h3>
                    <p>Art. 6 ust. 1 lit. b, c i f RODO (wykonanie umowy, obowiązki prawne, prawnie uzasadniony interes), a w przypadku marketingu — lit. a (zgoda).</p>
                </section>

                <section>
                    <h3 className="text-base font-semibold text-neutral-dark">Prawa użytkownika</h3>
                    <ul className="mt-2 list-disc pl-5">
                        <li>Dostęp do danych i kopia danych</li>
                        <li>Sprostowanie lub usunięcie danych</li>
                        <li>Ograniczenie przetwarzania</li>
                        <li>Przenoszenie danych</li>
                        <li>Sprzeciw wobec przetwarzania</li>
                        <li>Wycofanie zgody w dowolnym momencie</li>
                    </ul>
                </section>

                <section>
                    <h3 className="text-base font-semibold text-neutral-dark">Cookies i analityka</h3>
                    <p>Używamy plików cookies w celu działania serwisu, analityki i personalizacji. Możesz zarządzać nimi w ustawieniach przeglądarki.</p>
                </section>

                <p className="text-xs">*Materiał informacyjny jest wykorzystywany tylko w celach informacyjnych.</p>
            </div>
        </StaticPage>
    )
}
