import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/catalog";
export default function Home() {
  // Widths follow real A-series proportions: A3, A4, A5
  const wall = [[products[3], "w-[42%]", "A3"], [products[1], "w-[30%]", "A4"], [products[4], "w-[21%]", "A5"]] as const;
  return (
    <main>
      <section className="grid items-center gap-10 px-5 py-12 md:grid-cols-2 md:px-12 md:py-20">
        <div>
          <h1 className="text-5xl font-bold leading-none md:text-7xl">Art that finds its place.</h1>
          <p className="mt-5 max-w-md text-lg">Posters in A5, A4 and A3 for bedrooms, desks and the blank wall you keep looking at.</p>
          <Link href="/shop" className="mt-7 inline-block bg-forest px-7 py-3 font-semibold text-white">Shop posters</Link>
        </div>
        <div className="flex items-end justify-center gap-[3%] border-b-8 border-white bg-sand px-4 py-10">
          {wall.map(([p, w, size]) => (
            <figure key={size} className={w}>
              <div className="aspect-[210/297] border-4 border-white shadow-xl" style={{ background: p.art }} />
              <figcaption className="mt-2 text-center text-sm">{size}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <nav aria-label="Categories" className="flex flex-wrap gap-2 px-5 md:px-12">
        {categories.map(c => <Link key={c} href={{ pathname: "/shop", query: { category: c } }} className="border border-forest px-4 py-2 text-sm hover:bg-forest hover:text-white">{c}</Link>)}
      </nav>
      <section className="px-5 pt-14 md:px-12">
        <h2 className="mb-6 text-3xl font-bold">Start with these</h2>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">{products.slice(0, 4).map(p => <ProductCard key={p.slug} p={p} />)}</div>
      </section>
    </main>
  );
}
