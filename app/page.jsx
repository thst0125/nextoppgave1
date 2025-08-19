import Link from "next/link";
import PageLayout from "./components/PageLayout";

export default function HomePage() {
  return (
    <PageLayout>
      <h2 className="text-xl font-semibold mb-4">Velkommen til forsiden!</h2>
      <p className="mb-4">Dette er hovedsiden i appen.</p>
      <Link href="/about" className="text-blue-600 hover:underline">
        Gå til Om-siden
      </Link>
    </PageLayout>
  );
}
