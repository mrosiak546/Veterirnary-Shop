import StaticPage from "../../layouts/StaticPage";
import InfoCard from "../../components/InfoCard";
export default function AboutPage() {
    return (
        <StaticPage title="O nas" subtitle="Pomagamy opiekunom troszczyć się o zdrowie i komfort zwierząt, oferując sprawdzone produkty w atrakcyjnych cenach.">
            <section className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                    <InfoCard title="Nasza misja">
                        Naszą misją jest wspieranie opiekunów w dbaniu o zdrowie i dobre samopoczucie ich zwierząt. Wierzymy, że każdy pupil zasługuje na najlepszą opiekę, dlatego oferujemy szeroki wybór wysokiej jakości produktów weterynaryjnych, które pomagają w codziennej trosce o zdrowie i komfort.
                    </InfoCard>

                    <InfoCard title="Wartości">
                        <ul className="list-disc pl-5">
                            <li>Zdrowie i dobrostan zwierząt ponad wszystko</li>
                            <li>Przejrzysta komunikacja i uczciwe składy</li>
                            <li>Odpowiedzialność środowiskowa (opakowania, logistyka)</li>
                        </ul>
                    </InfoCard>
                </div>

                <div className="rounded-xl border border-neutral/20 bg-white p-5">
                    <h2 className="text-lg font-semibold text-neutral-dark">Jak działamy</h2>
                    <ol className="mt-3 space-y-3 text-sm text-neutral">
                        <li>1. <strong>Selekcja produktów:</strong> Współpracujemy tylko ze sprawdzonymi dostawcami i markami premium, aby zapewnić najwyższą jakość i bezpieczeństwo.</li>
                        <li>2. <strong>Ekspercka wiedza:</strong> Nasz zespół składa się z pasjonatów i specjalistów, którzy służą radą i pomocą w doborze odpowiednich produktów.</li>
                        <li>3. <strong>Przejrzystość:</strong> Dokładnie opisujemy skład i właściwości każdego produktu, abyś mógł świadomie dokonywać wyborów.</li>
                    </ol>
                </div>

                {/* Certyfikaty i zaufanie */}
                <div className="grid gap-4 md:grid-cols-3">
                    <InfoCard title="Współpraca z weterynarzami">Konsultujemy asortyment i treści edukacyjne.</InfoCard>
                    <InfoCard title="Bezpieczne płatności">Obsługujemy płatności online i za pobraniem.</InfoCard>
                    <InfoCard title="Zwroty do 14 dni">Prosta procedura, szybki zwrot środków.</InfoCard>
                </div>
            </section>
        </StaticPage>
    )
}
