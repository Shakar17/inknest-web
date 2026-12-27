"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <main className="p-12"><p>This page didn’t load.</p><button onClick={reset} className="mt-3 underline">Try again</button></main>;
}
