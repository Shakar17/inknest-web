import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/catalog";
type Q = { q?: string | string[]; category?: string | string[] };
const one = (v?: string | string[]) => (typeof v === "string" ? v : "");
export default async function Shop({ searchParams }: { searchParams: Promise<Q> }) {
  const sp = await searchParams;
  const q = one(sp.q).trim().slice(0, 60), category = one(sp.category);
  const list = products.filter(p => (!category || p.category === category) && p.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <main className="px-5 py-10 md:px-12">
      <h1 className="text-4xl font-bold">{categories.find(c => c === category) ?? "All posters"}</h1>
      <form className="my-6 flex flex-wrap gap-2">
        <input name="q" defaultValue={q} maxLength={60} aria-label="Search posters" placeholder="Search by name" className="border border-forest/40 px-3 py-2" />
        <select name="category" defaultValue={category} aria-label="Category" className="border border-forest/40 px-3 py-2">
          <option value="">All categories</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <button className="bg-forest px-5 py-2 text-white">Search</button>
      </form>
      {list.length ? <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">{list.map(p => <ProductCard key={p.slug} p={p} />)}</div>
        : <p>No posters match. <Link href="/shop" className="underline">Clear filters</Link></p>}
    </main>
  );
}
