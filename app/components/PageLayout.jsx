import Link from "next/link";

export default function PageLayout({ children }) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-start bg-gray-100 text-gray-900 p-6">
      <header className="w-full max-w-3xl flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Min Next.js App</h1>
        <nav className="space-x-4">
          <Link href="/" className="text-blue-600 hover:underline">
            Hjem
          </Link>
          <Link href="/about" className="text-blue-600 hover:underline">
            Om
          </Link>
          <Link href="/blog/eksempel" className="text-blue-600 hover:underline">
            Blogg
          </Link>
        </nav>
      </header>
      <section className="w-full max-w-3xl">{children}</section>
    </main>
  );
}
