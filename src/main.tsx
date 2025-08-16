import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import CartProvider from './components/cart/CartContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        {/* Wrapping App with CartProvider to provide cart context */}
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)
