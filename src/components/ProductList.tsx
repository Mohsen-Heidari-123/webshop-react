import type { Product }  from "../types";
import ProductCard  from "./ProductCard";
// Listan får alla produkter som ska visas, och funktionen för att lägga i korgen.
type ProductListProps = {
products: Product[];
onAdd: (product: Product) => void;
};

function ProductList({ products, onAdd }: ProductListProps) {
   // Inga produkter matchade sökningen: visa ett meddelande och avsluta.

    if (products.length === 0) {
        return <p>Inga produkter hittades.</p>
    }

    return (
        <section className="products">
            {/* .map gör om varje produkt till ett ProductCard */}
            {/* key = ett unikt värde, så att React kan hålla reda på varje kort */}
            {products.map((product) =>(
            <ProductCard key={product.id} product={product} onAdd={onAdd} /> 
            ))}
        </section>
    );
}

export default ProductList;