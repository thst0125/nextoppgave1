import Link from "next/link";
import PageLayout from "../components/PageLayout";

export default function AboutPage() {
  return (
    <PageLayout>
      <h2 className="text-xl font-semibold mb-4">Om denne appen</h2>
      <p className="mb-4">
        Dette er en enkel Next.js-app laget for å vise hvordan man bruker App
        Router og felles layout.
      </p>
      <Link href="/" className="text-blue-600 hover:underline">
        Tilbake til forsiden
      </Link>
    </PageLayout>
  );
}
