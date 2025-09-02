import ShopLayout from "./layouts/ShopLayout"
import Home from "./pages/Home"
import PromotionsPage from "./pages/PromotionsPages"
import ShopPage from "./pages/ShopPage"
import { Routes, Route } from "react-router-dom"
import SpeciesCategoryPage from "./pages/SpeciesCategoryPage"
import ContactPage from "./pages/ContactPage"
import ProductDetailsPage from "./pages/ProductDetailsPage"
import AboutPage from "./pages/static/AboutPage"
import TermsPage from "./pages/static/TermsPage"
import PrivacyPage from "./pages/static/PrivacyPage"
import ShippingReturnsPage from "./pages/static/ShippingReturnsPages"
import FaqPage from "./pages/static/FaqPage"
function App() {
  return (
    <>
      <ShopLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sklep" element={<ShopPage />} />
          <Route path="/promocje" element={<PromotionsPage />} />
          <Route path="/:species/:category" element={<SpeciesCategoryPage />} />
          <Route path="/kontakt" element={<ContactPage />} />
          {/* opcjonalnie 404 */}
          <Route path="*" element={<div className="p-8 text-sm text-neutral">Nie znaleziono strony.</div>} />
          <Route path="/produkt/:id" element={<ProductDetailsPage />} />

          {/* Informacje */}
          <Route path="/o-nas" element={<AboutPage />} />
          <Route path="/regulamin" element={<TermsPage />} />
          <Route path="/polityka-prywatnosci" element={<PrivacyPage />} />
          {/* Pomoc */}
          <Route path="/dostawa-i-zwroty" element={<ShippingReturnsPage />} />
          <Route path="/najczestsze-pytania" element={<FaqPage />} />
        </Routes>
      </ShopLayout>
    </>
  )
}

export default App
