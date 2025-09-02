import Container from "../Container";
import { NavItems } from "../../data/navItems";
import SearchBar from "../SearchBar";
import { Link } from "react-router-dom";

type MobileMenuProps = {
    isOpen: boolean;
    onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    if (!isOpen) return null;

    return (
        <div className=" sm:hidden border-t border-neutral/20 bg-white">
            <Container className="py-3">
                <div className="pb-3">
                    <SearchBar onSearch={(q) => console.log("SEARCH:", q)} />
                </div>

                <nav className="flex flex-col">
                    {NavItems.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            className="rounded-xl px-3 py-2 text-sm font-medium text-neutral-dark/90 hover:bg-neutral-light"
                            onClick={onClose}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </Container>
        </div>
    )
}