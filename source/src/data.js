// SAMPLE CONTENT: 1,040 generated clothing items. Replace with your real catalogue.
// Photos are free stock from Unsplash; each product shows a different crop, tinted in its color.
export const BRAND = "Northloom";
export const CURRENCY = "EGP";

export const IMAGES = [
  "https://images.unsplash.com/photo-1551232864-3f0890e580d9",
  "https://images.unsplash.com/photo-1604882767135-b41fac508fff",
  "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd",
  "https://images.unsplash.com/photo-1679212622264-646085f5653f",
];
const COLORS = [["Sand","#d8c3a0"],["Olive","#6b6f3a"],["Navy","#24325a"],["Charcoal","#3a3a3c"],["Cream","#efe6d2"],["Rust","#a8431f"],["Sage","#9aa88a"],["Black","#161616"],["Stone","#b9b1a2"],["Camel","#b98a54"],["Forest","#2f5a45"],["Burgundy","#6e2433"],["Sky","#8fb4d6"],["Denim","#4a6a94"],["Blush","#e3b8aa"],["Mustard","#c99a2e"],["Chocolate","#4d3326"],["Ivory","#f4efdf"],["Slate","#5b6770"],["Terracotta","#c0653f"],["Khaki","#a59b6a"],["Lilac","#b7a5cc"],["Teal","#2f7a7a"],["Coral","#e2735c"],["Oat","#d6c9ae"],["Ash","#9b9b98"],["Moss","#5c6b3d"],["Wine","#5a1f2d"],["Ink","#1f2a3d"],["Pebble","#c7bfb2"],["Clay","#b5755a"],["Mint","#a9d1bd"],["Taupe","#8b7b6b"],["Plum","#5d3a5a"],["Linen","#e5dccb"],["Pine","#264d3b"],["Honey","#d9a441"],["Mist","#c4ccd1"],["Cocoa","#6b4a3a"],["Pearl","#eae6df"]];
// type, category, base price
const TYPES = [
  ["Cotton Tee","Tops",350],["Linen Shirt","Tops",780],["Oxford Shirt","Tops",820],["Polo Shirt","Tops",520],["Henley","Tops",480],["Blouse","Tops",690],
  ["Chinos","Bottoms",760],["Wide Jeans","Bottoms",950],["Pleated Trousers","Bottoms",880],["Cargo Pants","Bottoms",840],["Linen Shorts","Bottoms",520],["Midi Skirt","Bottoms",700],["Sweatpants","Bottoms",680],
  ["Denim Jacket","Outerwear",1400],["Bomber Jacket","Outerwear",1650],["Trench Coat","Outerwear",2200],["Puffer Vest","Outerwear",1250],["Overcoat","Outerwear",2400],
  ["Crew Sweater","Knitwear",980],["Cardigan","Knitwear",1050],["Hoodie","Knitwear",900],["Zip Hoodie","Knitwear",950],["Knit Polo","Knitwear",760],
  ["Shirt Dress","Dresses",1150],["Wrap Dress","Dresses",1250],["Slip Dress","Dresses",980],
];
const FABRIC = { Tops:["100% cotton","Cotton linen blend"], Bottoms:["Cotton twill","Stretch denim"], Outerwear:["Waxed cotton","Wool blend"], Knitwear:["Merino blend","Brushed cotton"], Dresses:["Viscose crepe","Linen blend"] };
export const CATEGORIES = ["All", "Tops", "Bottoms", "Outerwear", "Knitwear", "Dresses"];
export const SIZES = ["XS", "S", "M", "L", "XL"];

export const PRODUCTS = Array.from({ length: COLORS.length * TYPES.length }, (_, i) => {
  const [type, category, base] = TYPES[Math.floor(i / COLORS.length)];
  const [colorName, color] = COLORS[i % COLORS.length];
  const price = base + ((i * 13) % 10) * 10;
  return {
    id: i, name: `${colorName} ${type}`, colorName, color, category, image: IMAGES[i % 4],
    price, old: i % 5 === 0 ? Math.round((price * 1.25) / 10) * 10 : 0,
    rating: (4 + ((i * 7) % 10) / 10).toFixed(1),
    fabric: FABRIC[category][i % 2], fit: ["Relaxed", "Regular", "Slim", "Oversized"][i % 4],
    ox: (i * 53) % 100, oy: (i * 29) % 100, z: 1 + ((i * 11) % 8) / 20,
  };
});
