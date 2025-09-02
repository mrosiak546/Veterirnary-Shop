import Container from "./Container";
import Logo from "./Logo";
import { Link } from "react-router-dom";
import { informationItems } from "../data/footerItems";
import { helpItems } from "../data/footerItems";

export default function Footer() {
    return (
        <footer className="border-t border-neutral/20 bg-white">
            <Container className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <Logo className="h-7 w-auto" />
                    <p className="mt-4 text-sm text-neutral">
                        Profesjonalne produkty weterynaryjne dla Twoich pupili. Zielony i szary design dla przejrzystości i spokoju.
                    </p>
                </div>

                <div>
                    <h3 className="text-sm font-semibold text-neutral-dark/90">Informacje</h3>
                    <ul className="mt-3 space-y-2 text-sm">
                        {informationItems.map((item) => (
                            <li key={item.to}>
                                <Link className="hover:text-primary-dark" to={item.to}>{item.label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-semibold text-neutral-dark/90">Pomoc</h3>
                    <ul className="mt-3 space-y-2 text-sm">
                        {helpItems.map((item) => (
                            <li key={item.to}>
                                <Link className="hover:text-primary-dark" to={item.to}>{item.label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-semibold text-neutral-dark/90">Kontakt</h3>
                    <ul className="mt-3 space-y-2 text-sm">
                        <li className="text-sm">ul. Nazwa 10, 00-000 Miasto</li>
                        <li className="text-sm">+48 123 456 789</li>
                        <li className="text-sm">kontakt@sklep-weterynaryjny.pl</li>
                    </ul>
                </div>
            </Container>
            <div className="border-t border-neutral/20 py-4">
                <Container className="flex flex-col items-center justify-between gap-3 text-xs text-neutral sm:flex-row">
                    <p>© {new Date().getFullYear()} Sklep Weterynaryjny. Wszelkie prawa zastrzeżone.</p>
                    <p className="text-neutral">Projekt w odcieniach zieleni i szarości • TailwindCSS + React</p>
                </Container>
            </div>
        </footer>
    )
}