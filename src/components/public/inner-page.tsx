"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    ChevronRight,
    HeartPulse,
} from "lucide-react";

type PageCard = {
    title: string;
    description: string;
    href?: string;
};

type PageSection = {
    title: string;
    description: string;
    bullets?: string[];
};

type InnerPageProps = {
    eyebrow: string;
    title: string;
    description: string;
    cards?: PageCard[];
    sections?: PageSection[];
    notice?: string;
};

export function InnerPage({
    eyebrow,
    title,
    description,
    cards = [],
    sections = [],
    notice,
}: InnerPageProps) {
    return (
        <>
            <section className="relative overflow-hidden bg-[#142d27] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
                <div className="absolute -right-24 -top-28 h-96 w-96 rounded-full border border-white/10" />
                <div className="absolute -right-8 -top-12 h-64 w-64 rounded-full border border-white/10" />

                <div className="relative mx-auto max-w-[1440px]">
                    <div className="mb-8 flex items-center gap-2 text-xs text-white/60">
                        <Link href="/" className="hover:text-white">
                            Home
                        </Link>
                        <ChevronRight size={13} />
                        <span className="text-emerald-300">{eyebrow}</span>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65 }}
                        className="max-w-4xl"
                    >
                        <span className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-300">
                            {eyebrow}
                        </span>

                        <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
                            {title}
                        </h1>

                        <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                            {description}
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
                <div className="mx-auto max-w-[1440px]">
                    {notice && (
                        <div className="mb-12 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
                            <HeartPulse className="mt-0.5 shrink-0 text-amber-600" size={20} />
                            <p className="text-sm leading-7 text-muted">{notice}</p>
                        </div>
                    )}

                    {sections.length > 0 && (
                        <div className="grid gap-6 lg:grid-cols-2">
                            {sections.map((section, index) => (
                                <motion.article
                                    key={section.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.06 }}
                                    className="rounded-[24px] border border-border bg-surface p-7 sm:p-9"
                                >
                                    <span className="text-xs font-bold uppercase tracking-widest text-primary">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <h2 className="mt-4 text-2xl font-semibold text-foreground">
                                        {section.title}
                                    </h2>

                                    <p className="mt-4 text-sm leading-7 text-muted">
                                        {section.description}
                                    </p>

                                    {section.bullets && (
                                        <ul className="mt-6 space-y-3">
                                            {section.bullets.map((bullet) => (
                                                <li
                                                    key={bullet}
                                                    className="flex items-start gap-3 text-sm text-foreground"
                                                >
                                                    <CheckCircle2
                                                        size={17}
                                                        className="mt-0.5 shrink-0 text-primary"
                                                    />
                                                    {bullet}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </motion.article>
                            ))}
                        </div>
                    )}

                    {cards.length > 0 && (
                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {cards.map((card, index) => (
                                <motion.article
                                    key={card.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.06 }}
                                    className="group flex flex-col rounded-[24px] border border-border bg-surface p-7 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                        <HeartPulse size={23} />
                                    </div>

                                    <h2 className="mt-7 text-xl font-semibold text-foreground">
                                        {card.title}
                                    </h2>

                                    <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                                        {card.description}
                                    </p>

                                    {card.href && (
                                        <Link
                                            href={card.href}
                                            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary"
                                        >
                                            Explore
                                            <ArrowUpRight
                                                size={17}
                                                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                                            />
                                        </Link>
                                    )}
                                </motion.article>
                            ))}
                        </div>
                    )}

                    {cards.length === 0 && sections.length === 0 && (
                        <div className="rounded-[24px] border border-border bg-surface p-8 text-center sm:p-12">
                            <HeartPulse size={34} className="mx-auto text-primary" />
                            <h2 className="mt-5 text-xl font-semibold text-foreground">
                                Information is being prepared
                            </h2>
                            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted">
                                Verified hospital information will be added here before this
                                content is published to the public.
                            </p>
                        </div>
                    )}

                    <div className="mt-14 flex flex-col justify-between gap-6 rounded-[24px] bg-primary/5 p-7 sm:flex-row sm:items-center sm:p-9">
                        <div>
                            <h2 className="text-xl font-semibold text-foreground">
                                Need more information?
                            </h2>
                            <p className="mt-2 text-sm text-muted">
                                Visit the contact information page for available guidance.
                            </p>
                        </div>

                        <Link
                            href="/contact"
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground"
                        >
                            Contact Information
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}