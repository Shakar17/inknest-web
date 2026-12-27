import Link from "next/link";
export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-12 border-b border-sand">
      <Link href="/" className="font-display text-2xl font-bold text-forest">INKNEST</Link>
      <nav className="flex gap-6 text-sm">
        <Link href="/shop">All posters</Link>
        <Link href="/shop?category=Wall+Collage+Kits">Collage kits</Link>
        <Link href="/shop?category=Mini+Polaroids">Mini polaroids</Link>
      </nav>
    </header>
  );
}
