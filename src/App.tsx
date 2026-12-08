// useState = Reacts minne. useEffect = kod som körs när något har ändrats.
import { useState, useEffect } from "react";

import type { CartItem, Product } from "./types";
import { products } from "./data/products";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

// Läser sparad korg från localStorage. Samma idé som loadCart i vanilla.
function loadCart(): CartItem[] {
  const saved = localStorage.getItem("cart");
  // Finns något sparat: gör om texten till en lista. Annars en tom lista.
  return saved ? JSON.parse(saved) : [];
}

function App() {
  // STATE 1: korgen.
  // cart = värdet just nu. setCart = funktionen som ändrar det.
  // loadCart skrivs UTAN () så att den bara körs en gång, vid start.
  const [cart, setCart] = useState<CartItem[]>(loadCart);

  // STATE 2: texten i sökrutan. Börjar tom.
  const [search, setSearch] = useState("");

  // Varje gång cart ändras sparas den i localStorage.
  // [cart] i slutet betyder: kör bara när cart har ändrats.
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Samma filter som i vanilla: behåll produkter vars namn innehåller sökordet.
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Lägg till en produkt i korgen.
  function addToCart(product: Product) {
    // setCart får en funktion som tar den gamla korgen (previous)
    // och ger tillbaka en NY korg.
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        // Finns redan: gör en ny lista där just den raden får quantity + 1.
        return previous.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      // Finns inte: lägg till produkten med quantity 1 i en NY lista.
      // ...previous = kopiera allt som redan finns.
      return [...previous, { ...product, quantity: 1 }];
    });
  }

  // Ta bort en rad ur korgen. filter behåller alla utom raden med rätt id.
  function removeFromCart(id: number) {
    setCart((previous) => previous.filter((item) => item.id !== id));
  }

  // Räknas ut varje gång sidan ritas. Behöver inte sparas som state.
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <Header count={count} />

      <main className="container">
        {/* Vi skickar ner data och funktioner till barnen som props. */}
        <SearchBar value={search} onChange={setSearch} />
        <ProductList products={filteredProducts} onAdd={addToCart} />
        <Cart items={cart} total={total} onRemove={removeFromCart} />
      </main>
    </>
  );
}

export default App;