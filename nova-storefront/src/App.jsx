
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";
import Orders from "./pages/Orders";

import { CartProvider } from "./context/CartContext";

function AnimatedRoutes() {
  const location = useLocation();

  // Automatically scroll to the top whenever the page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [location.pathname]);

  return (
    <>
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
        >
          <Routes location={location}>

            {/* Landing Page */}
            <Route path="/" element={<Landing />} />

            {/* Product Storefront */}
            <Route path="/shop" element={<Home />} />

            {/* Product Details */}
            <Route path="/product/:id" element={<Product />} />

            {/* Shopping Cart */}
            <Route path="/cart" element={<Cart />} />

            {/* Checkout */}
            <Route path="/checkout" element={<Checkout />} />

            {/* Order History */}
            <Route path="/orders" element={<Orders />} />

            {/* Order Confirmation */}
            <Route
              path="/order-confirmation/:orderId"
              element={<Confirmation />}
            />

            {/* Fallback */}
            <Route path="*" element={<Landing />} />

          </Routes>
        </motion.div>
      </AnimatePresence>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </CartProvider>
  );
}
