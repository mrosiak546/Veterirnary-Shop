import { Link } from "react-router-dom"

export default function Hero() {
    return (
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary/15 via-white to-neutral-light p-8 ring-1 ring-neutral/20">
            <div className="grid items-center gap-8 md:grid-cols-2">
                {/* Tekst */}
                <div>
                    <h1 className="text-3xl font-semibold trakcing-tight text-neutral-dark md:text-4xl">Zdrowie i komfort Twojego pupila</h1>
                    <p className="mt-3 max-w-prose text-neutral">Starannie wybrane karmy, suplementy i akcesoria z rekomendacją specjalistów</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link to="#" className="rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary">
                            Zobacz nowości
                        </Link>

                        <Link to="/promotions" className="rounded-2xl border border-neutral/30 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-dark hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary">Promocje</Link>
                    </div>
                </div>

                {/* Obrazek/Baner */}
                <div className="relative h-44 w-full rounded-2xl bg-white ring-1 ring-neutral/20 md:h-60">
                    <div className="absolute inset-0 grid place-items-center text-center">
                        <div>
                            <div className="mx-auto mb-3 h-16 w-16 rounded-full bg-primary/20" />
                            <p className="text-sm text-neutral"> Miejsce na grafike/baner</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}