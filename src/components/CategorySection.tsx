import { tiles } from "../data/categories";
import { Link } from "react-router-dom";
export default function CategorySection() {
    return (
        <div>
            <h2 className="text-xl font-semibold text-neutral-dark">Popularne Kategorie</h2>
            <div className="grid mt-4 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {tiles.map((tile) => (
                    <Link key={tile.to} to={tile.to} className="group rounded-2xl border border-neutral/30 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-1 hover:ring-primary/40">
                        <div className="mb-3 inline-grid h-10 w-10 place-items-center">
                            <tile.icon className="h-10 w-10" />
                        </div>
                        <h3 className="text-sm font-semibold text-neutral-dark group-hover:text-primary-dark">{tile.title}</h3>
                        <p className="mt-1 text-sm text-neutral">{tile.description}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}