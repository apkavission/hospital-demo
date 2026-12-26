import { notFound } from "next/navigation";

// No doctor profiles are currently approved for publication.

export async function generateStaticParams() {
    return [
        {
            slug: "__placeholder__",
        },
    ];
}

export default async function DoctorProfilePage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    if (!slug) {
        notFound();
    }

    notFound();
}