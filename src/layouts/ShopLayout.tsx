import React from "react";
import Container from "../components/Container";
import Header from "../components/header/Header";
import Footer from "../components/Footer";

type ShopLayoutProps = {
    children: React.ReactNode;
};

export default function ShopLayout({ children }: ShopLayoutProps) {
    return (
        <div className="min-h-dvh bg-neutral-light text-neutral-dark overflow-x-hidden">
            <Header />
            <main className="pb-16 pt-8">
                <Container>{children}</Container>
            </main>
            <Footer />
        </div>
    );
}