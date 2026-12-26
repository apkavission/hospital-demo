import { notFound } from "next/navigation";

// No verified news articles are currently published.

export async function generateStaticParams() {
    return [
        {
            slug: "__placeholder__",
        },
    ];
}

export default async function NewsDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    if (!slug) {
        notFound();
    }

    // Unverified news articles must not be published.
    notFound();
}