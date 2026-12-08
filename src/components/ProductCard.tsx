import type { Product } from "../types";

// Ett kort får två props:
// product = produkten som ska visas
// onAdd = en funktion som körs när man klickar på knappen
type ProductCardProps = {
    product: Product;
    onAdd: (product: Product) => void;
};

function ProductCard({product, onAdd}: ProductCardProps) {
    return (
        <article className="card">
                  {/* { } sätter in värden från produkten, som ${} i vanilla */}

            <img src={product.image} alt= {product.name} />
            <h2>{product.name}</h2>
            <p className="price">{product.price} kr</p>
              {/* () => onAdd(product) körs först vid klick. Utan () => skulle den köras direkt när sidan ritas. */}

            <button className="add-button" onClick={() => onAdd(product)}>
                Lägg i Varukorg 
            </button>
        </article>
    );
}

export default ProductCard;