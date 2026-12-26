"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Baby,
    Bed,
    CalendarDays,
    CheckCircle2,
    Clock3,
    HeartHandshake,
    HeartPulse,
    MapPin,
    Microscope,
    ShieldCheck,
    Stethoscope,
    Users,
    Activity,
    BookOpen,
    Phone,
} from "lucide-react";
import {
    PublicCmsAnnouncement,
    PublicCmsHeroContent,
} from "@/components/public/cms-public-sections";

import {
    hospitalInfo,
    services,
    departments,
    facilities,
    healthResources,
} from "@/data/public-content";

const iconMap = {
    stethoscope: Stethoscope,
    "heart-pulse": HeartPulse,
    bed: Bed,
    baby: Baby,
    microscope: Microscope,
    users: Users,
};

const reveal = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
};

function SectionHeading({
    eyebrow,
    title,
    description,
}: {
    eyebrow: string;
    title: string;
    description: string;
}) {
    return (
        <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                {eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {title}
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
                {description}
            </p>
        </div>
    );
}

export default function HomePage() {
    return (
        <>
            <PublicCmsAnnouncement />
            {/* HERO */}
            <section className="relative isolate min-h-[680px] overflow-hidden bg-[#101b19] text-white lg:min-h-[760px]">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=2000&q=90"
                    className="absolute inset-0 -z-20 h-full w-full object-cover"
                >
                    <source
                        src="https://videos.pexels.com/video-files/7578547/7578547-hd_1920_1080_25fps.mp4"
                        type="video/mp4"
                    />
                </video>

                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081714]/95 via-[#081714]/75 to-[#081714]/25" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#081714]/70 via-transparent to-[#081714]/20" />

                <div className="mx-auto flex min-h-[680px] max-w-[1440px] items-center px-5 py-24 sm:px-8 lg:min-h-[760px] lg:px-12">
                    <div className="grid w-full items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: {},
                                visible: {
                                    transition: { staggerChildren: 0.13 },
                                },
                            }}
                            className="max-w-3xl"
                        >
                            <motion.div variants={reveal}>
                                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-white/90 backdrop-blur-md">
                                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                    {hospitalInfo.location}
                                </span>
                            </motion.div>

                            <motion.h1
                                variants={reveal}
                                className="mt-8 text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl xl:text-[82px]"
                            >
                                Healthcare with
                                <span className="mt-2 block text-emerald-300">
                                    compassion.
                                </span>
                                Care with purpose.
                            </motion.h1>

                            <motion.p
                                variants={reveal}
                                className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg"
                            >
                                {hospitalInfo.description}
                            </motion.p>

                            <motion.div
                                variants={reveal}
                                className="mt-10 flex flex-wrap gap-4"
                            >
                                <Link
                                    href="/services"
                                    className="inline-flex h-14 items-center gap-3 rounded-full bg-emerald-400 px-7 text-sm font-bold text-[#10251f] transition hover:bg-emerald-300"
                                >
                                    Explore Our Services
                                    <ArrowUpRight size={18} />
                                </Link>

                                <Link
                                    href="/patient-information"
                                    className="inline-flex h-14 items-center gap-3 rounded-full border border-white/30 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                                >
                                    Patient Information
                                    <ArrowRight size={17} />
                                </Link>
                            </motion.div>

                            <motion.div
                                variants={reveal}
                                className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 text-xs text-white/65"
                            >
                                <span className="flex items-center gap-2">
                                    <HeartHandshake size={16} />
                                    Patient-centred approach
                                </span>
                                <span className="flex items-center gap-2">
                                    <ShieldCheck size={16} />
                                    Health information
                                </span>
                                <span className="flex items-center gap-2">
                                    <Activity size={16} />
                                    Community wellbeing
                                </span>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 35 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.9, delay: 0.4 }}
                            className="hidden justify-end lg:flex"
                        >
                            <div className="w-full max-w-[340px] rounded-[30px] border border-white/20 bg-white/10 p-7 shadow-2xl backdrop-blur-xl">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400 text-[#10251f]">
                                    <HeartPulse size={25} />
                                </div>
                                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                                    Your health matters
                                </p>
                                <h2 className="mt-3 text-2xl font-semibold leading-snug">
                                    Information to help you make informed healthcare decisions.
                                </h2>
                                <p className="mt-4 text-sm leading-7 text-white/65">
                                    Explore healthcare information, patient guidance and
                                    available hospital resources.
                                </p>
                                <Link
                                    href="/health-resources"
                                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-white"
                                >
                                    Explore health resources
                                    <ArrowUpRight size={17} />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
                <PublicCmsHeroContent />

                <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white/55 md:flex">
                    <ArrowDown size={15} />
                    Scroll to explore
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
                <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-2">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-surface-secondary">
                            <Image
                                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1400&q=90"
                                alt="Illustrative image of healthcare professionals"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-contain p-3"
                            />
                        </div>

                        <div className="absolute -bottom-7 right-5 max-w-[250px] rounded-2xl border border-border bg-surface p-5 shadow-xl sm:right-10">
                            <HeartHandshake className="text-primary" size={25} />
                            <p className="mt-3 text-sm font-semibold text-foreground">
                                Care begins with understanding.
                            </p>
                            <p className="mt-2 text-xs leading-5 text-muted">
                                A welcoming and informative patient experience.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={reveal}
                        transition={{ duration: 0.7 }}
                    >
                        <SectionHeading
                            eyebrow="Welcome"
                            title="A healthcare experience built around people."
                            description="This website is designed to make hospital information easier to explore. Discover healthcare topics, learn about services and find useful guidance for your hospital visit."
                        />

                        <div className="mt-8 space-y-5">
                            {[
                                "Clear and accessible patient information",
                                "An organised overview of healthcare services",
                                "Health education for individuals and families",
                            ].map((item) => (
                                <div key={item} className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={19}
                                        className="mt-0.5 shrink-0 text-primary"
                                    />
                                    <p className="text-sm text-foreground">{item}</p>
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/about"
                            className="mt-9 inline-flex items-center gap-3 text-sm font-bold text-primary"
                        >
                            Learn more about the hospital
                            <ArrowUpRight size={17} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* SERVICES */}
            <section className="bg-surface px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
                <div className="mx-auto max-w-[1440px]">
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                        <SectionHeading
                            eyebrow="Healthcare Services"
                            title="Explore healthcare services."
                            description="Browse service information and learn about different areas of healthcare. Actual availability should be confirmed with the hospital."
                        />
                        <Link
                            href="/services"
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary"
                        >
                            View all services
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {services.map((service, index) => {
                            const Icon =
                                iconMap[service.icon as keyof typeof iconMap];

                            return (
                                <motion.div
                                    key={service.number}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ delay: index * 0.07, duration: 0.5 }}
                                >
                                    <Link
                                        href={service.href}
                                        className="group flex h-full min-h-[250px] flex-col rounded-[24px] border border-border bg-background p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                                                <Icon size={23} />
                                            </span>
                                            <span className="text-xs font-semibold tracking-widest text-muted">
                                                {service.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-8 text-xl font-semibold text-foreground">
                                            {service.title}
                                        </h3>
                                        <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                                            {service.description}
                                        </p>

                                        <div className="mt-7 flex items-center justify-between border-t border-border pt-5 text-sm font-semibold text-primary">
                                            Explore service
                                            <ArrowUpRight
                                                size={18}
                                                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                                            />
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* DEPARTMENTS */}
            <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
                <div className="mx-auto max-w-[1440px]">
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                        <SectionHeading
                            eyebrow="Hospital Departments"
                            title="Explore areas of healthcare."
                            description="Find general information about different healthcare departments and the types of patient guidance they may provide."
                        />
                        <Link
                            href="/departments"
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary"
                        >
                            All departments
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {departments.map((department, index) => (
                            <motion.div
                                key={department.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link
                                    href={department.href}
                                    className="group block overflow-hidden rounded-[25px] border border-border bg-surface"
                                >
                                    <div className="relative flex aspect-[4/3] items-center justify-center bg-surface-secondary p-3">
                                        <Image
                                            src={department.image}
                                            alt={`${department.title} - illustrative stock image`}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-contain p-3 transition duration-500 group-hover:scale-[1.03]"
                                        />
                                        <span className="absolute bottom-5 left-5 rounded-full bg-background/90 px-3 py-1.5 text-[10px] font-semibold text-muted backdrop-blur">
                                            Illustrative image
                                        </span>
                                    </div>

                                    <div className="p-6">
                                        <h3 className="text-xl font-semibold text-foreground">
                                            {department.title}
                                        </h3>
                                        <p className="mt-3 text-sm leading-7 text-muted">
                                            {department.description}
                                        </p>
                                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">
                                            Learn more
                                            <ArrowUpRight size={17} />
                                        </span>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PATIENT INFORMATION BANNER */}
            <section className="px-5 pb-24 sm:px-8 lg:px-12">
                <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[30px] bg-[#142d27] px-7 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
                    <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
                    <div className="absolute -right-8 -top-16 h-64 w-64 rounded-full border border-white/10" />

                    <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
                        <div className="max-w-2xl">
                            <span className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-300">
                                Patient Information
                            </span>
                            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                                Know what to expect before your visit.
                            </h2>
                            <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                                Find general guidance about appointments, patient
                                preparation, hospital visits and healthcare information.
                            </p>
                            <Link
                                href="/patient-information"
                                className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-emerald-400 px-6 text-sm font-bold text-[#10251f] transition hover:bg-emerald-300"
                            >
                                Patient guide
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>

                        <div className="hidden h-44 w-44 items-center justify-center rounded-full border border-white/15 bg-white/5 lg:flex">
                            <HeartPulse size={82} strokeWidth={1} className="text-emerald-300" />
                        </div>
                    </div>
                </div>
            </section>

            {/* FACILITIES */}
            <section className="bg-surface px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
                <div className="mx-auto max-w-[1440px]">
                    <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
                        <SectionHeading
                            eyebrow="Facilities & Environment"
                            title="A closer look at healthcare spaces."
                            description="Explore illustrative healthcare environments. These stock photographs are not verified photographs of Oda Government Hospital."
                        />
                        <Link
                            href="/facilities"
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary"
                        >
                            Explore facilities
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    <div className="mt-14 grid gap-5 md:grid-cols-3">
                        {facilities.map((facility, index) => (
                            <motion.div
                                key={facility.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                                className="overflow-hidden rounded-[24px] border border-border bg-background"
                            >
                                <div className="relative flex aspect-[4/3] items-center justify-center bg-surface-secondary p-3">
                                    <Image
                                        src={facility.image}
                                        alt={`${facility.title} - illustrative stock image`}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-contain p-3"
                                    />
                                </div>
                                <div className="p-5">
                                    <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                                        Illustrative stock visual
                                    </span>
                                    <h3 className="mt-2 font-semibold text-foreground">
                                        {facility.title}
                                    </h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* HEALTH RESOURCES */}
            <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
                <div className="mx-auto max-w-[1440px]">
                    <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
                        <SectionHeading
                            eyebrow="Health Education"
                            title="Knowledge is part of better health."
                            description="Explore general educational resources to help individuals and families learn more about everyday health and wellbeing."
                        />
                        <Link
                            href="/health-resources"
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary"
                        >
                            All resources
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    <div className="mt-14 grid gap-5 md:grid-cols-3">
                        {healthResources.map((resource) => (
                            <Link
                                key={resource.title}
                                href={resource.href}
                                className="group rounded-[24px] border border-border bg-surface p-7 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                    <BookOpen size={22} />
                                </div>
                                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                                    {resource.category}
                                </p>
                                <h3 className="mt-3 text-xl font-semibold leading-snug text-foreground">
                                    {resource.title}
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-muted">
                                    {resource.description}
                                </p>
                                <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary">
                                    Read more
                                    <ArrowUpRight
                                        size={17}
                                        className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* APPOINTMENT INFORMATION */}
            <section className="border-y border-border bg-surface px-5 py-20 sm:px-8 lg:px-12">
                <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                            Plan Your Visit
                        </span>
                        <h2 className="mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
                            Find the information you need for your hospital visit.
                        </h2>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
                            Review appointment guidance and patient information before
                            visiting. Please confirm current procedures and availability
                            directly with the hospital.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Link
                            href="/appointments"
                            className="rounded-2xl border border-border bg-background p-6 transition hover:border-primary"
                        >
                            <CalendarDays size={25} className="text-primary" />
                            <h3 className="mt-5 font-semibold text-foreground">
                                Appointment Guidance
                            </h3>
                            <p className="mt-2 text-xs leading-6 text-muted">
                                General information about preparing for an appointment.
                            </p>
                            <ArrowUpRight size={18} className="mt-5 text-primary" />
                        </Link>

                        <Link
                            href="/contact"
                            className="rounded-2xl border border-border bg-background p-6 transition hover:border-primary"
                        >
                            <MapPin size={25} className="text-primary" />
                            <h3 className="mt-5 font-semibold text-foreground">
                                Contact & Location
                            </h3>
                            <p className="mt-2 text-xs leading-6 text-muted">
                                Find location information and available contact details.
                            </p>
                            <ArrowUpRight size={18} className="mt-5 text-primary" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* DISCLAIMER / CONTACT CTA */}
            <section className="px-5 py-20 sm:px-8 lg:px-12">
                <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 rounded-[28px] border border-border bg-surface p-8 sm:p-10 lg:flex-row lg:items-center">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                            Need More Information?
                        </span>
                        <h2 className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
                            We believe clear information makes every visit easier.
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-muted">
                            Contact and hospital-specific details on this demonstration
                            website must be verified before they are used by the public.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex h-13 shrink-0 items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition hover:opacity-90"
                    >
                        Contact Information
                        <ArrowUpRight size={17} />
                    </Link>
                </div>
            </section>
        </>
    );
}