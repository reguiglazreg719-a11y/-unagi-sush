import { useState } from "react";
import Header from "./components/Header.jsx";
import CategoryTabs from "./components/CategoryTabs.jsx";
import ProductCard from "./components/ProductCard.jsx";
import ProductModal from "./components/ProductModal.jsx";
import CartSidebar from "./components/CartSidebar.jsx";
import { CATEGORIES, PRODUCTS, INITIAL_CART } from "./data/products.js";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [cart, setCart] = useState(INITIAL_CART);
  const [activeProduct, setActiveProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);

  const filteredProducts =
    activeCategory === "ALL"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const itemCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  function openProduct(product) {
    setActiveProduct(product);
    setSelectedVariant(product.variants[0]);
  }

  function closeModal() {
    setActiveProduct(null);
    setSelectedVariant(null);
  }

  function confirmAddToCart() {
    if (!activeProduct || !selectedVariant) return;

    const cartId = `${activeProduct.id}-${selectedVariant.id}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.id === cartId);
      if (existing) {
        return prev.map((i) =>
          i.id === cartId ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        {
          id: cartId,
          name: activeProduct.name,
          detail: selectedVariant.label,
          qty: 1,
          price: selectedVariant.price,
        },
        ...prev,
      ];
    });

    closeModal();
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div className="min-h-screen w-full bg-bg text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-6 md:px-8">
        <Header itemCount={itemCount} />

        <CategoryTabs
          categories={CATEGORIES}
          active={activeCategory}
          onChange={setActiveCategory}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={openProduct}
              />
            ))}
          </div>

          <CartSidebar
            cart={cart}
            itemCount={itemCount}
            subtotal={subtotal}
            onRemove={removeFromCart}
          />
        </div>
      </div>

      <ProductModal
        product={activeProduct}
        selectedVariant={selectedVariant}
        onSelectVariant={setSelectedVariant}
        onClose={closeModal}
        onConfirm={confirmAddToCart}
      />
    </div>
  );
}
