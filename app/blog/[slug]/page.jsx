import PageLayout from "../../components/PageLayout";

export default function BlogPost({ params }) {
  return (
    <PageLayout>
      <h2 className="text-xl font-semibold mb-4">Bloggpost: {params.slug}</h2>
      <p>
        Dette er en dynamisk underside med slug: <strong>{params.slug}</strong>
      </p>
    </PageLayout>
  );
}
