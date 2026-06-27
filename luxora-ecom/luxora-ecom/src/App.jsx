import React, { useState, useCallback } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ProductsPage from "./components/ProductsPage";
import CartSidebar from "./components/CartSidebar";
import CheckoutPage from "./components/CheckoutPage";
import OrdersPage from "./components/OrdersPage";
import AdminPage from "./components/AdminPage";
import Toast from "./components/Toast";

export default function App() {
  const [page, setPage] = useState("home");   // home | checkout | orders | admin
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, id: Date.now() });
  }, []);

  // ── Cart helpers ─────────────────────────────────────────────
  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        if (existing.qty >= product.stockQuantity) {
          showToast("Maximum stock reached", "error");
          return prev;
        }
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    showToast(`${product.name} added to cart`);
  }, [showToast]);

  const updateQty = useCallback((productId, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
    } else {
      setCart((prev) =>
        prev.map((i) => (i.product.id === productId ? { ...i, qty } : i))
      );
    }
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const goCheckout = () => { setPage("checkout"); };

  return (
    <div className="app">
      <Navbar
        page={page}
        setPage={setPage}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />

      {/* Page content */}
      {page === "home" && (
        <ProductsPage onAddToCart={addToCart} />
      )}
      {page === "checkout" && (
        <CheckoutPage
          cart={cart}
          onOrderPlaced={() => {
            clearCart();
            showToast("Order placed! 🎉");
          }}
        />
      )}
      {page === "orders" && <OrdersPage />}
      {page === "admin" && <AdminPage showToast={showToast} />}

      {/* Cart Sidebar */}
      {cartOpen && (
        <CartSidebar
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onCheckout={goCheckout}
        />
      )}

      {/* Toast */}
      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}