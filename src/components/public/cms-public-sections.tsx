"use client";

import Link from "next/link";
import {
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Clock3,
    MapPin,
    Stethoscope,
} from "lucide-react";
import {
    CMS_KEYS,
    CmsRecord,
} from "@/lib/public-cms";
import {
    useHospitalSettings,
    usePublishedCmsCollection,
} from "@/hooks/use-cms-data";

function getText(value: unknown, fallback = "") {
    return typeof value === "string" && value.trim() ? value : fallback;
}

function getRecordTitle(record: CmsRecord) {
    return getText(record.title) || getText(record.name, "Untitled");
}

function getRecordDescription(record: CmsRecord) {
    return (
        getText(record.description) ||
        getText(record.summary) ||
        getText(record.content, "More information will be available soon.")
    );
}

function getRecordImage(record: CmsRecord) {
    return (
        getText(record.imageUrl) ||
        getText(record.image) ||
        getText(record.photo)
    );
}

function EmptyState({ message }: { message: string }) {
    return (
        <div className="rounded-3xl border border-dashed border-border bg-surface-secondary/50 px-6 py-14 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Stethoscope size={22} />
            </div>
            <p className="text-sm text-muted">{message}</p>
        </div>
    );
}

export function PublicCmsAnnouncement() {
    const settings = useHospitalSettings();

    const announcement = getText(settings.announcement);
    const announcementEnabled =
        settings.announcementEnabled === true ||
        String(settings.announcementEnabled).toLowerCase() === "yes";

    if (!announcement || !announcementEnabled) return null;

    return (
        <div className="border-b border-primary/20 bg-primary/10 px-4 py-3 text-center">
            <p className="text-sm font-medium text-foreground">{announcement}</p>
        </div>
    );
}

export function PublicCmsHeroContent() {
    const settings = useHospitalSettings();

    const title = getText(settings.heroTitle);
    const description = getText(settings.heroDescription);
    const tagline = getText(settings.tagline);

    if (!title && !description && !tagline) return null;

    return (
        <div className="max-w-3xl">
            {tagline && (
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                    {tagline}
                </p>
            )}

            {title && (
                <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-6xl">
                    {title}
                </h1>
            )}

            {description && (
                <p className="mt-5 max-w-2xl text-base leading-8 text-muted md:text-lg">
                    {description}
                </p>
            )}
        </div>
    );
}

export function PublicCmsNews() {
    const { records } = usePublishedCmsCollection<CmsRecord>(CMS_KEYS.news);

    if (!records.length) {
        return <EmptyState message="News and updates will appear here when published." />;
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {records.map((record, index) => {
                const image = getRecordImage(record);
                const slug = getText(record.slug, record.id ?? String(index));

                return (
                    <article
                        key={record.id ?? slug}
                        className="group overflow-hidden rounded-3xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        {image && (
                            <div className="aspect-[16/10] overflow-hidden bg-surface-secondary">
                                <img
                                    src={image}
                                    alt={getRecordTitle(record)}
                                    className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                                />
                            </div>
                        )}

                        <div className="p-6">
                            <div className="mb-4 flex items-center gap-2 text-xs text-muted">
                                <CalendarDays size={14} />
                                {getText(record.date, "Hospital update")}
                            </div>

                            <h3 className="text-lg font-semibold text-foreground">
                                {getRecordTitle(record)}
                            </h3>

                            <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">
                                {getRecordDescription(record)}
                            </p>

                            <Link
                                href={`/news/${slug}`}
                                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                            >
                                Read update <ArrowRight size={16} />
                            </Link>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

export function PublicCmsDoctors() {
    const { records } = usePublishedCmsCollection<CmsRecord>(
        "doctors",
        "doctors"
    );

    if (!records.length) {
        return (
            <EmptyState message="Verified and published doctor profiles will appear here." />
        );
    }

    return (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {records.map((record) => {
                const image = getRecordImage(record);
                const slug = getText(record.slug, record.id ?? "");

                return (
                    <article
                        key={record.id}
                        className="overflow-hidden rounded-3xl border border-border bg-surface"
                    >
                        <div className="aspect-[4/3] overflow-hidden bg-surface-secondary">
                            {image ? (
                                <img
                                    src={image}
                                    alt={getRecordTitle(record)}
                                    className="h-full w-full object-contain"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-primary">
                                    <Stethoscope size={42} />
                                </div>
                            )}
                        </div>

                        <div className="p-6">
                            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                                <CheckCircle2 size={13} />
                                Verified profile
                            </div>

                            <h3 className="text-lg font-semibold text-foreground">
                                {getRecordTitle(record)}
                            </h3>

                            <p className="mt-1 text-sm text-primary">
                                {getText(record.specialty) ||
                                    getText(record.department, "Medical professional")}
                            </p>

                            <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">
                                {getRecordDescription(record)}
                            </p>

                            {slug && (
                                <Link
                                    href={`/doctors/${slug}`}
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                                >
                                    View profile <ArrowRight size={16} />
                                </Link>
                            )}
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

export function PublicCmsServices() {
    const { records } = usePublishedCmsCollection<CmsRecord>(CMS_KEYS.services);

    if (!records.length) {
        return <EmptyState message="Hospital services will appear here when published." />;
    }

    return (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {records.map((record) => (
                <article
                    key={record.id}
                    className="rounded-3xl border border-border bg-surface p-6 transition hover:border-primary/40 hover:shadow-lg"
                >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Stethoscope size={22} />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                        {getRecordTitle(record)}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted">
                        {getRecordDescription(record)}
                    </p>
                </article>
            ))}
        </div>
    );
}

export function PublicCmsDepartments() {
    const { records } = usePublishedCmsCollection<CmsRecord>("departments");

    if (!records.length) {
        return <EmptyState message="Department information will appear here when published." />;
    }

    return (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {records.map((record) => (
                <article
                    key={record.id}
                    className="rounded-3xl border border-border bg-surface p-6"
                >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Stethoscope size={21} />
                    </div>
                    <h3 className="font-semibold text-foreground">
                        {getRecordTitle(record)}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted">
                        {getRecordDescription(record)}
                    </p>
                </article>
            ))}
        </div>
    );
}

export function PublicCmsFacilities() {
    const { records } = usePublishedCmsCollection<CmsRecord>(
        CMS_KEYS.facilities
    );

    if (!records.length) {
        return <EmptyState message="Facility information will appear here when published." />;
    }

    return (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {records.map((record) => {
                const image = getRecordImage(record);

                return (
                    <article
                        key={record.id}
                        className="overflow-hidden rounded-3xl border border-border bg-surface"
                    >
                        {image ? (
                            <div className="aspect-[16/10] overflow-hidden bg-surface-secondary">
                                <img
                                    src={image}
                                    alt={getRecordTitle(record)}
                                    className="h-full w-full object-contain"
                                />
                            </div>
                        ) : (
                            <div className="flex aspect-[16/10] items-center justify-center bg-surface-secondary text-primary">
                                <MapPin size={32} />
                            </div>
                        )}

                        <div className="p-6">
                            <h3 className="font-semibold text-foreground">
                                {getRecordTitle(record)}
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-muted">
                                {getRecordDescription(record)}
                            </p>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

export function PublicCmsOpeningInfo() {
    const settings = useHospitalSettings();
    const openingInfo = getText(settings.openingInfo);

    if (!openingInfo) return null;

    return (
        <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-5">
            <Clock3 className="mt-0.5 shrink-0 text-primary" size={20} />
            <p className="text-sm leading-7 text-muted">{openingInfo}</p>
        </div>
    );
}