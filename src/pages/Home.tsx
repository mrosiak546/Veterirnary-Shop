import CategorySection from "../components/CategorySection";
import Hero from "../components/Hero";
import NewProducts from "../components/NewProducts";


export default function Home() {
    return (
        <section className="space-y-10">
            <Hero />
            <CategorySection />
            <NewProducts />
        </section>
    )
}