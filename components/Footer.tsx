export default function Footer() {
  const n = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  return (
    <footer className="mt-20 bg-forest px-5 py-10 text-sand md:px-12">
      <p className="font-display text-xl">Art that finds its place.</p>
      {n && <a className="mt-3 inline-block underline" target="_blank" rel="noopener noreferrer"
        href={`https://wa.me/${n}?text=${encodeURIComponent("Hi INKNEST, I need help choosing a poster.")}`}>Chat with us on WhatsApp</a>}
    </footer>
  );
}
