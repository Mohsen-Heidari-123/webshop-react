// Den här filen innehåller "ritningar" (typer). Den har ingen riktig data.
// TypeScript använder ritningarna för att varna dig om du gör fel.

// export = andra filer får använda den här typen.
// type Product = en ritning över hur en produkt ska se ut.
export  type Product = {
    id: number;    // id måste vara ett tal, till exempel 1
    name: string;  // namn måste vara text, till exempel "Gamingmus"
    price: number; // pris måste vara ett tal, till exempel 499
    image: string; // bildens adress måste vara text, till exempel "/images/mus.jpg"
}


// En rad i varukorgen är en produkt PLUS ett antal.
// & betyder "och": ta allt från Product och lägg till quantity.
export type CartItem = Product & {
    quantity: number; // hur många av produkten som ligger i korgen
}