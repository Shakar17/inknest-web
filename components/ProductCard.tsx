import type { Product } from "@/lib/catalog";
export default function ProductCard({ p }: { p: Product }) {
  return (
    <article>
      <div className="bg-sand p-5">{p.pack ? <div aria-hidden className="flex aspect-[210/297] items-center justify-center"><div className="w-4/5 -rotate-3 bg-white p-2 pb-10 shadow-lg"><div className="aspect-square" style={{ background: p.art }} /></div></div>
        : <div aria-hidden className="aspect-[210/297] border-8 border-white shadow-lg" style={{ background: p.art }} />}</div>
      <h3 className="mt-3 font-semibold">{p.name}</h3>
      <p className="text-sm text-ink/70">{p.category}, {p.pack ? `pack of ${p.pack}` : "A4"} ₹{p.price}</p>
    </article>
  );
}
