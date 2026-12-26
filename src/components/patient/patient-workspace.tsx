
"use client";

import { useMemo, useState } from "react";
import {
    Activity, CalendarDays, CheckCircle2, Clock3, CreditCard,
    Download, FileText, FlaskConical, HeartPulse, MapPin,
    Pill, Plus, Search, Stethoscope, UserRound, Users,
    Bell, Building2, ChevronRight, AlertCircle, X
} from "lucide-react";

export type PatientSection =
    | "overview"
    | "appointments"
    | "book-appointment"
    | "doctors"
    | "medical-records"
    | "prescriptions"
    | "lab-reports"
    | "admissions"
    | "billing"
    | "notifications"
    | "profile"
    | "settings";

const appointments = [
    { id: "APT-3012", doctor: "Dr. Daniel Owusu", department: "General OPD", date: "29 Dec 2026", time: "09:30 AM", type: "Follow-up", status: "Confirmed" },
    { id: "APT-2984", doctor: "Dr. Abena Mensah", department: "Maternity", date: "18 Dec 2026", time: "10:00 AM", type: "Consultation", status: "Completed" },
    { id: "APT-2910", doctor: "Dr. Samuel Boateng", department: "General OPD", date: "04 Dec 2026", time: "11:30 AM", type: "Review", status: "Completed" },
    { id: "APT-2875", doctor: "Dr. Daniel Owusu", department: "General OPD", date: "20 Nov 2026", time: "09:00 AM", type: "Consultation", status: "Completed" },
];

const doctors = [
    { name: "Dr. Daniel Owusu", initials: "DO", department: "General OPD", specialty: "General Medical Care", availability: "Available for appointments" },
    { name: "Dr. Abena Mensah", initials: "AM", department: "Maternity", specialty: "Maternal Health", availability: "Appointment required" },
    { name: "Dr. Samuel Boateng", initials: "SB", department: "General OPD", specialty: "General Medical Care", availability: "Appointment required" },
];

const records = [
    { id: "REC-1042", title: "General consultation", department: "General OPD", date: "18 Dec 2026", doctor: "Dr. Daniel Owusu", type: "Consultation" },
    { id: "REC-1038", title: "Routine health review", department: "General OPD", date: "04 Dec 2026", doctor: "Dr. Samuel Boateng", type: "Review" },
    { id: "REC-1021", title: "Outpatient visit", department: "General OPD", date: "20 Nov 2026", doctor: "Dr. Daniel Owusu", type: "Visit" },
];

const prescriptions = [
    { id: "RX-2081", medicine: "Paracetamol 500mg", instructions: "As directed by your clinician", date: "18 Dec 2026", status: "Issued" },
    { id: "RX-2065", medicine: "Vitamin supplement", instructions: "As directed by your clinician", date: "04 Dec 2026", status: "Issued" },
    { id: "RX-2012", medicine: "Prescription item", instructions: "Review with your clinician", date: "20 Nov 2026", status: "Completed" },
];

const labReports = [
    { id: "LAB-801", test: "Full Blood Count", date: "18 Dec 2026", department: "Laboratory", status: "Ready" },
    { id: "LAB-795", test: "Blood Glucose", date: "04 Dec 2026", department: "Laboratory", status: "Ready" },
    { id: "LAB-782", test: "Routine Screening", date: "20 Nov 2026", department: "Laboratory", status: "Processing" },
];

const invoices = [
    { id: "INV-5021", description: "Outpatient consultation", date: "18 Dec 2026", amount: "GHS 80.00", status: "Paid" },
    { id: "INV-4982", description: "Laboratory services", date: "04 Dec 2026", amount: "GHS 45.00", status: "Paid" },
    { id: "INV-4910", description: "Outpatient services", date: "20 Nov 2026", amount: "GHS 60.00", status: "Pending" },
];

const notificationsSeed = [
    { id: 1, title: "Appointment confirmed", detail: "Your appointment with Dr. Daniel Owusu is scheduled for 29 December.", time: "Today", unread: true },
    { id: 2, title: "Laboratory report ready", detail: "Your Full Blood Count report is available in Lab Reports.", time: "18 Dec 2026", unread: true },
    { id: 3, title: "Appointment completed", detail: "Your recent consultation has been marked as completed.", time: "18 Dec 2026", unread: false },
];

const navTitles: Record<PatientSection, string> = {
    overview: "Overview",
    appointments: "My Appointments",
    "book-appointment": "Book an Appointment",
    doctors: "My Doctors",
    "medical-records": "Medical Records",
    prescriptions: "Prescriptions",
    "lab-reports": "Lab Reports",
    admissions: "Admissions",
    billing: "Billing & Payments",
    notifications: "Notifications",
    profile: "My Profile",
    settings: "Settings",
};

const cn = (...values: (string | false | undefined)[]) => values.filter(Boolean).join(" ");

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return <section className={cn("rounded-2xl border border-border bg-surface shadow-sm", className)}>{children}</section>;
}

function Heading({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
    return (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4">
            <div>
                <h2 className="font-semibold text-foreground">{title}</h2>
                {description && <p className="mt-1 text-sm text-muted">{description}</p>}
            </div>
            {action}
        </div>
    );
}

function Avatar({ initials, large = false }: { initials: string; large?: boolean }) {
    return <div className={cn("flex shrink-0 items-center justify-center rounded-xl bg-primary/10 font-semibold text-primary", large ? "size-12 text-sm" : "size-10 text-xs")}>{initials}</div>;
}

function Status({ children }: { children: string }) {
    const styles: Record<string, string> = {
        Confirmed: "bg-emerald-500/10 text-emerald-600",
        Completed: "bg-surface-secondary text-muted",
        Ready: "bg-emerald-500/10 text-emerald-600",
        Processing: "bg-amber-500/10 text-amber-600",
        Paid: "bg-emerald-500/10 text-emerald-600",
        Pending: "bg-amber-500/10 text-amber-600",
        Issued: "bg-sky-500/10 text-sky-600",
    };
    return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-medium", styles[children] || "bg-surface-secondary text-muted")}>{children}</span>;
}

function Stat({ label, value, note, icon: Icon }: { label: string; value: string; note: string; icon: typeof CalendarDays }) {
    return (
        <Panel className="p-5">
            <div className="flex items-start justify-between gap-3">
                <div><p className="text-sm text-muted">{label}</p><p className="mt-2 text-2xl font-semibold text-foreground">{value}</p></div>
                <div className="rounded-xl bg-primary/10 p-3 text-primary"><Icon size={20} /></div>
            </div>
            <p className="mt-3 text-xs text-muted">{note}</p>
        </Panel>
    );
}

function SearchField({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
    return (
        <div className="flex h-10 items-center gap-2 rounded-xl border border-border bg-background px-3">
            <Search size={16} className="text-muted" />
            <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted" />
        </div>
    );
}

export default function PatientWorkspace({ initialSection = "overview" }: { initialSection?: PatientSection }) {
    const [search, setSearch] = useState("");
    const [notifications, setNotifications] = useState(notificationsSeed);
    const [booking, setBooking] = useState({ department: "General OPD", doctor: "Dr. Daniel Owusu", date: "", time: "09:00 AM", reason: "" });
    const [bookingMessage, setBookingMessage] = useState("");
    const [selectedRecord, setSelectedRecord] = useState<(typeof records)[number] | null>(null);

    const filteredAppointments = useMemo(() => appointments.filter(a =>
        `${a.id} ${a.doctor} ${a.department} ${a.status}`.toLowerCase().includes(search.toLowerCase())
    ), [search]);

    const filteredRecords = useMemo(() => records.filter(r =>
        `${r.id} ${r.title} ${r.department} ${r.doctor}`.toLowerCase().includes(search.toLowerCase())
    ), [search]);

    const filteredPrescriptions = useMemo(() => prescriptions.filter(p =>
        `${p.id} ${p.medicine}`.toLowerCase().includes(search.toLowerCase())
    ), [search]);

    const filteredLabs = useMemo(() => labReports.filter(l =>
        `${l.id} ${l.test} ${l.status}`.toLowerCase().includes(search.toLowerCase())
    ), [search]);

    const filteredInvoices = useMemo(() => invoices.filter(i =>
        `${i.id} ${i.description} ${i.status}`.toLowerCase().includes(search.toLowerCase())
    ), [search]);

    const unread = notifications.filter(n => n.unread).length;

    const title = navTitles[initialSection];

    function tableSearch(placeholder: string) {
        return <div className="p-5"><SearchField value={search} onChange={setSearch} placeholder={placeholder} /></div>;
    }

    function renderOverview() {
        return (
            <>
                <div className="overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
                    <div className="max-w-2xl">
                        <p className="text-sm text-primary-foreground/75">PATIENT PORTAL · ODA GOVERNMENT HOSPITAL</p>
                        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Welcome back, Ama</h2>
                        <p className="mt-2 max-w-lg text-sm leading-6 text-primary-foreground/80">Keep track of your appointments, medical records and health updates from one place.</p>
                        <button onClick={() => window.location.assign("/patient/book-appointment")} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-primary hover:bg-white/90"><Plus size={16} /> Book an appointment</button>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <Stat label="Upcoming appointments" value="01" note="Next visit · 29 December" icon={CalendarDays} />
                    <Stat label="Medical records" value="03" note="Your recent visit history" icon={FileText} />
                    <Stat label="Lab reports ready" value="02" note="Available to review" icon={FlaskConical} />
                    <Stat label="Active prescriptions" value="02" note="Demo prescription records" icon={Pill} />
                </div>

                <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
                    <Panel>
                        <Heading title="Next appointment" description="Your upcoming hospital visit" />
                        <div className="p-5">
                            <div className="flex flex-wrap items-center gap-4">
                                <div className="flex size-16 flex-col items-center justify-center rounded-2xl bg-primary/10 text-primary"><span className="text-xs font-medium">DEC</span><span className="text-2xl font-bold">29</span></div>
                                <div className="min-w-0 flex-1"><p className="font-semibold text-foreground">General OPD consultation</p><p className="mt-1 text-sm text-muted">Dr. Daniel Owusu</p><p className="mt-1 text-xs text-muted"><Clock3 size={13} className="mr-1 inline" />09:30 AM · Tuesday</p></div>
                                <Status>Confirmed</Status>
                            </div>
                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4"><p className="text-xs text-muted">Appointment ID: APT-3012</p><button onClick={() => window.location.assign("/patient/appointments")} className="text-sm font-medium text-primary hover:underline">View appointment <ChevronRight size={15} className="inline" /></button></div>
                        </div>
                    </Panel>
                    <Panel>
                        <Heading title="Health snapshot" description="Demo patient overview" />
                        <div className="space-y-4 p-5">
                            <div className="flex items-center gap-3"><div className="rounded-xl bg-emerald-500/10 p-2.5 text-emerald-600"><HeartPulse size={19} /></div><div><p className="text-sm font-medium text-foreground">Patient status</p><p className="text-xs text-muted">Registered patient</p></div></div>
                            <div className="flex items-center gap-3"><div className="rounded-xl bg-sky-500/10 p-2.5 text-sky-600"><Activity size={19} /></div><div><p className="text-sm font-medium text-foreground">Recent visit</p><p className="text-xs text-muted">18 December 2026</p></div></div>
                            <div className="flex items-center gap-3"><div className="rounded-xl bg-violet-500/10 p-2.5 text-violet-600"><FileText size={19} /></div><div><p className="text-sm font-medium text-foreground">Records on file</p><p className="text-xs text-muted">3 sample records</p></div></div>
                        </div>
                    </Panel>
                </div>

                <Panel>
                    <Heading title="Recent activity" description="Your latest patient portal updates" />
                    <div className="divide-y divide-border">
                        {[
                            ["Laboratory report ready", "Your Full Blood Count report is available.", "18 Dec 2026", FlaskConical],
                            ["Appointment completed", "Your consultation has been completed.", "18 Dec 2026", CalendarDays],
                            ["Prescription issued", "A prescription record was added to your portal.", "18 Dec 2026", Pill],
                        ].map(([name, detail, date, Icon]: any) => <div key={name} className="flex items-center gap-3 px-5 py-4"><div className="rounded-xl bg-primary/10 p-2.5 text-primary"><Icon size={18} /></div><div className="min-w-0 flex-1"><p className="text-sm font-medium text-foreground">{name}</p><p className="mt-1 text-xs text-muted">{detail}</p></div><span className="text-xs text-muted">{date}</span></div>)}
                    </div>
                </Panel>
            </>
        );
    }

    function renderAppointments() {
        return <Panel><Heading title="My appointments" description="View your upcoming and previous hospital visits" /><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-background text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-3">Appointment</th><th className="px-5 py-3">Doctor</th><th className="px-5 py-3">Department</th><th className="px-5 py-3">Date & time</th><th className="px-5 py-3">Status</th></tr></thead><tbody className="divide-y divide-border">{filteredAppointments.map(a => <tr key={a.id}><td className="px-5 py-4"><p className="font-medium text-foreground">{a.id}</p><p className="mt-1 text-xs text-muted">{a.type}</p></td><td className="px-5 py-4 text-foreground">{a.doctor}</td><td className="px-5 py-4 text-muted">{a.department}</td><td className="px-5 py-4 text-muted">{a.date}<br />{a.time}</td><td className="px-5 py-4"><Status>{a.status}</Status></td></tr>)}</tbody></table></div></Panel>;
    }

    function renderBooking() {
        return <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]"><Panel><Heading title="Request an appointment" description="Choose a department and preferred appointment time" /><form onSubmit={e => { e.preventDefault(); setBookingMessage("Your demo appointment request has been prepared. No real booking was submitted."); }} className="space-y-4 p-5"><div><label className="mb-1.5 block text-sm font-medium text-foreground">Department</label><select value={booking.department} onChange={e => setBooking({ ...booking, department: e.target.value, doctor: e.target.value === "Maternity" ? "Dr. Abena Mensah" : "Dr. Daniel Owusu" })} className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none"><option>General OPD</option><option>Maternity</option><option>Child Health</option><option>Laboratory</option></select></div><div><label className="mb-1.5 block text-sm font-medium text-foreground">Preferred clinician</label><select value={booking.doctor} onChange={e => setBooking({ ...booking, doctor: e.target.value })} className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none"><option>Dr. Daniel Owusu</option><option>Dr. Abena Mensah</option><option>Dr. Samuel Boateng</option></select></div><div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-1.5 block text-sm font-medium text-foreground">Preferred date</label><input required type="date" min="2026-12-26" value={booking.date} onChange={e => setBooking({ ...booking, date: e.target.value })} className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none" /></div><div><label className="mb-1.5 block text-sm font-medium text-foreground">Preferred time</label><select value={booking.time} onChange={e => setBooking({ ...booking, time: e.target.value })} className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none">{["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"].map(t => <option key={t}>{t}</option>)}</select></div></div><div><label className="mb-1.5 block text-sm font-medium text-foreground">Reason for visit</label><textarea rows={3} value={booking.reason} onChange={e => setBooking({ ...booking, reason: e.target.value })} placeholder="Briefly describe the reason for your visit..." className="w-full rounded-xl border border-border bg-background p-3 text-sm text-foreground outline-none placeholder:text-muted" /></div><button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"><CalendarDays size={16} /> Review request</button>{bookingMessage && <p className="rounded-xl bg-emerald-500/10 p-3 text-sm text-emerald-600">{bookingMessage}</p>}</form></Panel><Panel><Heading title="Before your visit" description="Helpful appointment information" /><div className="space-y-4 p-5"><div className="flex gap-3"><Clock3 className="shrink-0 text-primary" size={19} /><div><p className="text-sm font-medium text-foreground">Arrive in advance</p><p className="mt-1 text-xs leading-5 text-muted">Allow time for registration and check-in before your appointment.</p></div></div><div className="flex gap-3"><FileText className="shrink-0 text-primary" size={19} /><div><p className="text-sm font-medium text-foreground">Bring relevant records</p><p className="mt-1 text-xs leading-5 text-muted">Bring any previous reports or documents relevant to your visit.</p></div></div><div className="flex gap-3"><AlertCircle className="shrink-0 text-primary" size={19} /><div><p className="text-sm font-medium text-foreground">Demo booking notice</p><p className="mt-1 text-xs leading-5 text-muted">This form previews the booking experience. It does not submit a real hospital appointment.</p></div></div></div></Panel></div>;
    }

    function renderDoctors() {
        return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{doctors.map(d => <Panel key={d.name} className="p-5"><div className="flex items-center gap-3"><Avatar initials={d.initials} large /><div><h3 className="font-semibold text-foreground">{d.name}</h3><p className="text-xs text-muted">{d.department}</p></div></div><p className="mt-5 text-sm text-foreground">{d.specialty}</p><p className="mt-2 flex items-center gap-2 text-xs text-muted"><span className="size-2 rounded-full bg-emerald-500" />{d.availability}</p><div className="mt-5 border-t border-border pt-4"><p className="text-xs text-muted">Hospital clinician profile · Sample information</p></div></Panel>)}</div>;
    }

    function renderRecords() {
        return <Panel><Heading title="Medical records" description="Your recent visit and consultation history" /><div className="divide-y divide-border">{filteredRecords.map(r => <div key={r.id} className="flex flex-wrap items-center gap-3 px-5 py-4"><div className="rounded-xl bg-primary/10 p-3 text-primary"><FileText size={20} /></div><div className="min-w-0 flex-1"><p className="font-medium text-foreground">{r.title}</p><p className="mt-1 text-xs text-muted">{r.id} · {r.department} · {r.date}</p><p className="mt-1 text-xs text-muted">{r.doctor}</p></div><button onClick={() => setSelectedRecord(r)} className="text-sm font-medium text-primary hover:underline">View details</button></div>)}</div>{selectedRecord && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelectedRecord(null)}><div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6" onClick={e => e.stopPropagation()}><div className="flex items-center justify-between"><h3 className="font-semibold text-foreground">Record details</h3><button onClick={() => setSelectedRecord(null)} className="rounded-lg p-2 text-muted hover:bg-background"><X size={18} /></button></div><p className="mt-5 text-lg font-semibold text-foreground">{selectedRecord.title}</p><div className="mt-4 space-y-3 text-sm">{[["Record ID", selectedRecord.id], ["Department", selectedRecord.department], ["Date", selectedRecord.date], ["Clinician", selectedRecord.doctor], ["Type", selectedRecord.type]].map(([k, v]) => <div key={k} className="flex justify-between gap-3 border-b border-border pb-2"><span className="text-muted">{k}</span><span className="text-right font-medium text-foreground">{v}</span></div>)}</div><p className="mt-4 text-xs text-muted">Sample record for demonstration only.</p></div></div>}</Panel>;
    }

    function renderPrescriptions() {
        return <Panel><Heading title="Prescriptions" description="Review your medication records and instructions" />{tableSearch("Search medicine or prescription ID...")}<div className="divide-y divide-border">{filteredPrescriptions.map(p => <div key={p.id} className="flex flex-wrap items-center gap-3 px-5 py-4"><div className="rounded-xl bg-violet-500/10 p-3 text-violet-600"><Pill size={20} /></div><div className="min-w-0 flex-1"><p className="font-medium text-foreground">{p.medicine}</p><p className="mt-1 text-xs text-muted">{p.id} · {p.date}</p><p className="mt-1 text-xs text-muted">{p.instructions}</p></div><Status>{p.status}</Status></div>)}</div><p className="px-5 py-4 text-xs text-muted">Follow the instructions provided by your treating clinician. Sample data only.</p></Panel>;
    }

    function renderLabs() {
        return <Panel><Heading title="Laboratory reports" description="Track your requested tests and report availability" />{tableSearch("Search test name or report ID...")}<div className="divide-y divide-border">{filteredLabs.map(l => <div key={l.id} className="flex flex-wrap items-center gap-3 px-5 py-4"><div className="rounded-xl bg-sky-500/10 p-3 text-sky-600"><FlaskConical size={20} /></div><div className="min-w-0 flex-1"><p className="font-medium text-foreground">{l.test}</p><p className="mt-1 text-xs text-muted">{l.id} · {l.date}</p></div><Status>{l.status}</Status>{l.status === "Ready" && <button className="rounded-lg p-2 text-muted hover:bg-background" title="Demo download"><Download size={17} /></button>}</div>)}</div></Panel>;
    }

    function renderAdmissions() {
        return <Panel><Heading title="Admissions" description="View your hospital admission information" /><div className="p-5"><div className="rounded-2xl border border-dashed border-border bg-background p-8 text-center"><div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Building2 size={25} /></div><h3 className="mt-4 font-semibold text-foreground">No active admission</h3><p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">There are no active admission records in this sample patient profile. Admission information will appear here when available.</p></div><div className="mt-5 rounded-xl bg-primary/5 p-4"><p className="text-sm font-medium text-foreground">Need assistance?</p><p className="mt-1 text-xs leading-5 text-muted">Please contact the appropriate hospital department for admission-related enquiries.</p></div></div></Panel>;
    }

    function renderBilling() {
        return <Panel><Heading title="Billing & payments" description="Review your sample invoices and payment status" />{tableSearch("Search invoice or service...")}<div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-background text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-3">Invoice</th><th className="px-5 py-3">Description</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Amount</th><th className="px-5 py-3">Status</th></tr></thead><tbody className="divide-y divide-border">{filteredInvoices.map(i => <tr key={i.id}><td className="px-5 py-4 font-medium text-foreground">{i.id}</td><td className="px-5 py-4 text-muted">{i.description}</td><td className="px-5 py-4 text-muted">{i.date}</td><td className="px-5 py-4 font-medium text-foreground">{i.amount}</td><td className="px-5 py-4"><Status>{i.status}</Status></td></tr>)}</tbody></table></div><p className="px-5 py-4 text-xs text-muted">Amounts and invoices are illustrative demo records, not actual hospital charges.</p></Panel>;
    }

    function renderNotifications() {
        return <Panel><Heading title="Notifications" description={`${unread} unread updates`} action={<button onClick={() => setNotifications(old => old.map(n => ({ ...n, unread: false })))} className="text-sm font-medium text-primary hover:underline">Mark all as read</button>} /><div className="divide-y divide-border">{notifications.map(n => <div key={n.id} className={cn("flex gap-3 px-5 py-4", n.unread && "bg-primary/[0.035]")}><div className="rounded-xl bg-primary/10 p-2.5 text-primary"><Bell size={18} /></div><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><p className="text-sm font-semibold text-foreground">{n.title}</p>{n.unread && <span className="size-2 rounded-full bg-primary" />}</div><p className="mt-1 text-sm text-muted">{n.detail}</p><p className="mt-2 text-xs text-muted">{n.time}</p></div>{n.unread && <button onClick={() => setNotifications(old => old.map(x => x.id === n.id ? { ...x, unread: false } : x))} className="self-center rounded-lg p-2 text-muted hover:bg-background"><CheckCircle2 size={17} /></button>}</div>)}</div></Panel>;
    }

    function renderProfile() {
        return <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]"><Panel><div className="flex flex-col items-center p-7 text-center"><div className="flex size-20 items-center justify-center rounded-3xl bg-primary/10 text-2xl font-semibold text-primary">AM</div><h3 className="mt-4 text-lg font-semibold text-foreground">Ama Mensah</h3><p className="mt-1 text-sm text-muted">Patient</p><span className="mt-3 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600">Registered patient</span><div className="mt-6 w-full space-y-3 border-t border-border pt-5 text-left text-sm"><div className="flex justify-between"><span className="text-muted">Patient ID</span><span className="font-medium text-foreground">ODH-10024</span></div><div className="flex justify-between"><span className="text-muted">Member since</span><span className="font-medium text-foreground">2024</span></div></div></div></Panel><Panel><Heading title="Personal information" description="Your sample patient profile" /><div className="grid gap-4 p-5 sm:grid-cols-2">{[["Full name", "Ama Mensah"], ["Patient ID", "ODH-10024"], ["Email", "ama.mensah@example.test"], ["Phone", "+233 24 000 1024"], ["Date of birth", "14 June 1994"], ["Gender", "Female"]].map(([k, v]) => <div key={k}><p className="mb-1.5 text-xs font-medium text-muted">{k}</p><div className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground">{v}</div></div>)}</div><p className="border-t border-border px-5 py-4 text-xs text-muted">This profile uses fictional demonstration details.</p></Panel></div>;
    }

    function renderSettings() {
        return <div className="max-w-2xl space-y-5"><Panel><Heading title="Portal preferences" description="Manage your patient portal display preferences" /><div className="space-y-4 p-5"><div className="flex items-center justify-between gap-3"><div><p className="text-sm font-medium text-foreground">Appearance</p><p className="mt-1 text-xs text-muted">Use the theme switcher in the top bar to change dark or light mode.</p></div><span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Theme enabled</span></div><div className="border-t border-border pt-4"><p className="text-sm font-medium text-foreground">Notifications</p><p className="mt-1 text-xs text-muted">Your sample portal notifications can be reviewed in the Notifications section.</p></div></div></Panel><Panel className="p-5"><p className="font-semibold text-foreground">Privacy reminder</p><p className="mt-2 text-sm leading-6 text-muted">This is a demonstration portal with fictional patient records. Do not enter personal medical information.</p></Panel></div>;
    }

    const descriptions: Record<PatientSection, string> = {
        overview: "Your health information and hospital activity in one place.",
        appointments: "Review upcoming visits and your appointment history.",
        "book-appointment": "Choose your preferred department, clinician and visit time.",
        doctors: "View clinician information in this sample portal.",
        "medical-records": "Review your sample consultation and visit history.",
        prescriptions: "View medication records and prescription instructions.",
        "lab-reports": "Track the status of your laboratory investigations.",
        admissions: "View hospital admission information.",
        billing: "Review illustrative invoices and payment records.",
        notifications: "Your appointment reminders and patient portal updates.",
        profile: "Your patient details and profile information.",
        settings: "Manage your portal preferences.",
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">PATIENT PORTAL / ODA GOVERNMENT HOSPITAL</p>
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h1>
                    <p className="mt-1.5 text-sm text-muted">{descriptions[initialSection]}</p>
                </div>
                <div className="rounded-xl border border-border bg-surface px-3 py-2 text-xs text-muted"><CalendarDays size={14} className="mr-2 inline" />26 December 2026</div>
            </div>

            {initialSection === "overview" && renderOverview()}
            {initialSection === "appointments" && renderAppointments()}
            {initialSection === "book-appointment" && renderBooking()}
            {initialSection === "doctors" && renderDoctors()}
            {initialSection === "medical-records" && renderRecords()}
            {initialSection === "prescriptions" && renderPrescriptions()}
            {initialSection === "lab-reports" && renderLabs()}
            {initialSection === "admissions" && renderAdmissions()}
            {initialSection === "billing" && renderBilling()}
            {initialSection === "notifications" && renderNotifications()}
            {initialSection === "profile" && renderProfile()}
            {initialSection === "settings" && renderSettings()}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
                <span>Oda Government Hospital · Patient Portal</span>
                <span>Sample data · Demonstration only</span>
            </div>
        </div>
    );
}
