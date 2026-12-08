import type { CartItem } from "../types";

// Korgen får: raderna, totalsumman och en funktion för att ta bort en rad.
type CartProps = {
  items: CartItem[];
  total: number;
  onRemove: (id: number) => void;
};

function Cart({ items, total, onRemove }: CartProps) {
  return (
    <section className="cart">
      <h2>Din varukorg</h2>

      {/* villkor ? om sant : om falskt  (en kort if-sats) */}
      {/* Om korgen är tom visas meddelandet, annars visas raderna. */}
      {items.length === 0 ? (
        <p>Varukorgen är tom.</p>
      ) : (
        items.map((item) => (
          <div className="cart-item" key={item.id}>
            <span>
              {item.name} x {item.quantity}
            </span>
            <span>{item.price * item.quantity} kr</span>
            {/* Vid klick skickas id:t på just den här raden till onRemove */}
            <button className="remove-button" onClick={() => onRemove(item.id)}>
              Ta bort
            </button>
          </div>
        ))
      )}

      {/* Totalsumman kommer färdigräknad från App */}
      <p className="cart-total">Totalt: {total} kr</p>
    </section>
  );
}

export default Cart;