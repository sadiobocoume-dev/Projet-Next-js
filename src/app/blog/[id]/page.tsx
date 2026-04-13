//
export default async function ArticlePage({ params }:
    { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if (id === "1") {
        return <h1>Introduction a Next.js</h1>
    }
    if (id === '2') {
        return <h1>Le routing par fichiers</h1>
    }
    return <h1>Article introuvalbe</h1>
}

export async function generateMetadata({
    params
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return {
        title: `Article ${id}`,
        description: `Contenu de l'article numero${id}`
    }
}