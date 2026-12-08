 // import type = hämta bara en ritning, inte riktig kod.
// "../types" = gå upp en mapp (från data till src) och hämta filen types.
import type { Product } from "../types";

// : Product[] betyder "en lista där varje sak måste följa ritningen Product".
// Glömmer du ett fält, eller skriver fel sorts värde, varnar VS Code.
// Bilderna ligger i public/images. Allt i public nås med / först.
export const products: Product[] = [
    {id: 1, name: "Gamingnus", price: 499, image: "/images/mus.jpg"},
    {id: 2, name: "Mekaniskt tangenbord", price: 999, image: "/images/tangentbord.jpg"},
    {id: 3, name: "Gaming-headset", price: 799, image: "/images/headset.jpg"},
    {id: 4, name: "Musmatta XL", price: 249, image:"/images/musmatta.jpg"},
    {id: 5, name: "Gamingstol", price: 2499, image: "/images/stol.jpg"},
    {id: 6, name: "HandKontroll", price: 599, image: "/images/kontroll.jpg"}
];