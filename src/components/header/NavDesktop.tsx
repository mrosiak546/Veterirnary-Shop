import Container from "../Container";
import { NavItems } from "../../data/navItems";
import { Link } from "react-router-dom";
export default function NavDesktop() {
    return (
        <nav className="hidden border-t border-neutral/20 bg-white sm:block ">
            <Container className="flex h-12 items-center gap-6">
                {NavItems.map((item) => (
                    <Link
                        key={item.label}
                        to={item.to}
                        className="text-sm font-medium text-neutral-dark/90 hover:text-primary-dark"
                    >
                        {item.label}
                    </Link>
                ))}
            </Container>
        </nav>
    )
}
