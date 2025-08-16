import ShopLayout from "./layouts/ShopLayout"
import Home from "./pages/Home"
import PromotionsPage from "./pages/PromotionsPages"
import ShopPage from "./pages/ShopPage"
import { Routes, Route } from "react-router-dom"
import SpeciesCategoryPage from "./pages/SpeciesCategoryPage"
import ContactPage from "./pages/ContactPage"
import ProductDetailsPage from "./pages/ProductDetailsPage"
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
        </Routes>
      </ShopLayout>
    </>
  )
}

export default App
