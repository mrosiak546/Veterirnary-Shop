import StaticPage from "../../layouts/StaticPage";
import QA from "../../data/faqData";
export default function FaqPage() {
    return (
        <StaticPage title="Najczęstsze pytania" subtitle="Szybkie odpowiedzi na najczęstsze wątpliwości.">
            <div className="rounded-2xl border border-neutral/20 bg-white divide-y">
                {QA.map((item, idx) => (
                    <details key={idx} className="p-4 group">
                        <summary className="flex cursor-pointer list-none items-center justify-between">
                            <span className="text-sm font-semibold text-neutral-dark">{item.q}</span>
                            <span className="rounded-md border border-neutral/30 bg-neutral-light px-2 py-0.5 text-xs text-neutral group-open:hidden">&#9650;</span>
                            <span className="hidden rounded-md border border-neutral/30 bg-neutral-light px-2 py-0.5 text-xs text-neutral group-open:inline">&#9660;</span>
                        </summary>
                        <p className="mt-2 text-sm text-neutral">{item.a}</p>
                    </details>
                ))}
            </div>
        </StaticPage>
    )
}
