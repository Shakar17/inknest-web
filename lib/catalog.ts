export const categories = ["Anime","Cars","Movies","Aesthetic","Music","Custom Posters","Wall Collage Kits","Mini Polaroids"] as const;
export type Category = (typeof categories)[number];
export type Product = { slug: string; name: string; category: Category; price: number; art: string; pack?: number };

// Sample data (A4 prices in INR). Phase 2 moves this to Supabase.
export const products: Product[] = [
  { slug: "blade-at-dusk", name: "Blade at Dusk", category: "Anime", price: 199, art: "linear-gradient(160deg,#e8b04b,#9c3d2e 60%,#2a1a2e)" },
  { slug: "night-apex", name: "Night Apex", category: "Cars", price: 219, art: "linear-gradient(200deg,#1b2430 40%,#c8462f 41% 55%,#d9d2c3 56%)" },
  { slug: "last-reel", name: "The Last Reel", category: "Movies", price: 199, art: "radial-gradient(circle at 50% 35%,#f2e3bd 0 18%,#33424f 19%)" },
  { slug: "quiet-hills", name: "Quiet Hills", category: "Aesthetic", price: 179, art: "linear-gradient(#ece3d2 45%,#8ea58c 46% 68%,#1f4d38 69%)" },
  { slug: "side-b", name: "Side B", category: "Music", price: 199, art: "radial-gradient(circle,#ece3d2 0 12%,#1d241f 13% 45%,#d8893b 46%)" },
  { slug: "your-photo", name: "Your Photo, Printed", category: "Custom Posters", price: 249, art: "repeating-linear-gradient(45deg,#ece3d2 0 12px,#fff 12px 24px)" },
  { slug: "green-room-kit", name: "Green Room Kit", category: "Wall Collage Kits", price: 699, art: "conic-gradient(#1f4d38 25%,#ece3d2 0 50%,#8ea58c 0 75%,#d8c7a3 0)" },
  { slug: "memory-minis", name: "Memory Minis", category: "Mini Polaroids", price: 149, pack: 12, art: "linear-gradient(#d8c7a3 55%,#8ea58c 56%)" },
];
