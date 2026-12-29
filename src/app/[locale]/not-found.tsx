import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-4xl font-medium">This page is not in the edit</h1>
      <p className="mt-3 text-sage">
        The stay, region, or guide you asked for is not on Andean Stays.
      </p>
      <p className="mt-6 flex gap-4">
        <Link href="/en">English</Link>
        <Link href="/es">Español</Link>
      </p>
    </div>
  );
}
