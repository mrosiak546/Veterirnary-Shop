import Container from "../Container";
import Logo from "../Logo";
import UserIcon from "../icons/UserIcon";
import CartIcon from "../icons/CartIcon";
import MenuIcon from "../icons/MenuIcon";
import NavDesktop from "./NavDesktop";
import MobileMenu from "./MobileMenu";
import SearchBar from "../SearchBar";
import CartCount from "./CartCount";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../cart/CartContext";
import MiniCart from "../cart/MiniCart";

type HeaderActionsProps = {
    cartCount?: number;
    onToggleMobile: () => void;
}

function HeaderActions({ onToggleMobile }: HeaderActionsProps) {
    const { count } = useCart();
    const [isCartOpen, setCartOpen] = useState(false);
    return (
        <div className="flex items-center gap-2">
            {/* Ikona użytkownika */}
            <button
                className="rounded-xl p-2 text-neutral-dark hover:bg-neutral-light focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Moje konto"
                title="Moje konto"
            >
                <UserIcon />
            </button>
            {/* Ikona koszyka */}
            <button
                className="relative rounded-xl p-2 text-neutral-dark hover:bg-neutral-light focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Koszyk"
                title="Koszyk"
                onClick={() => setCartOpen(!isCartOpen)}
            >
                <CartIcon />
                <CartCount count={count} />
            </button>

            {/* Ikona menu mobilnego */}
            <button
                className="sm:hidden rounded-xl p-2 text-neutral-dark hover:bg-neutral-light focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Menu"
                title="Menu"
                onClick={onToggleMobile}
            >
                <MenuIcon />
            </button>

            <MiniCart isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
        </div>
    )
}


export default function Header() {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-neutral/20 bg-white/80 backdrop-blur-none">
            <Container className="flex h-16 items-center justify-between gap-3">
                {/* Logo */}
                <Link to="/" className="flex items-center text-primary hover:opacity-90" aria-label="Strona główna">
                    <Logo />
                </Link>

                {/* Search Bar */}
                <div className="hidden sm:block flex-1">
                    <SearchBar onSearch={(q) => console.log("SEARCH:", q)} />
                </div>

                {/* Actions */}
                <HeaderActions
                    cartCount={5}
                    onToggleMobile={() => setMobileMenuOpen(!isMobileMenuOpen)}
                />
            </Container>
            {/* Desktop Navigation */}
            <NavDesktop />

            {/* Mobile Menu */}
            <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
        </header >
    )
}
