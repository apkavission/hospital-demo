
"use client";

import { useMemo, useState } from "react";
import {
    Activity, AlertCircle, ArrowDownRight, ArrowUpRight, Bell,
    CalendarDays, Check, CheckCircle2, ChevronDown, Clock3,
    ClipboardList, FileText, FlaskConical, LayoutDashboard,
    Menu, MoreHorizontal, Plus, Search, Settings2, Stethoscope,
    UserRound, Users, X
} from "lucide-react";

type Section =
    | "overview" | "appointments" | "patients" | "consultations"
    | "prescriptions" | "laboratory" | "schedule"
    | "notifications" | "profile";

export type StaffSection =
    | "overview"
    | "appointments"
    | "patients"
    | "consultations"
    | "prescriptions"
    | "laboratory"
    | "schedule"
    | "notifications"
    | "profile";

const navigation: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "appointments", label: "Appointments", icon: CalendarDays },
    { id: "patients", label: "Patients", icon: Users },
    { id: "consultations", label: "Consultations", icon: Stethoscope },
    { id: "prescriptions", label: "Prescriptions", icon: ClipboardList },
    { id: "laboratory", label: "Laboratory", icon: FlaskConical },
    { id: "schedule", label: "My Schedule", icon: Clock3 },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "profile", label: "My Profile", icon: UserRound },
];

const appointments = [
    { id: "APT-2041", name: "Ama Mensah", initials: "AM", age: 32, gender: "Female", department: "General OPD", time: "09:00 AM", type: "Follow-up", status: "Checked in", color: "green" },
    { id: "APT-2042", name: "Kwame Asante", initials: "KA", age: 45, gender: "Male", department: "General OPD", time: "09:30 AM", type: "Consultation", status: "In progress", color: "blue" },
    { id: "APT-2043", name: "Akosua Boateng", initials: "AB", age: 27, gender: "Female", department: "Maternity", time: "10:00 AM", type: "Follow-up", status: "Waiting", color: "amber" },
    { id: "APT-2044", name: "Kofi Owusu", initials: "KO", age: 61, gender: "Male", department: "General OPD", time: "10:30 AM", type: "Consultation", status: "Waiting", color: "amber" },
    { id: "APT-2045", name: "Efua Addo", initials: "EA", age: 38, gender: "Female", department: "General OPD", time: "11:00 AM", type: "Review", status: "Confirmed", color: "purple" },
    { id: "APT-2046", name: "Yaw Frimpong", initials: "YF", age: 54, gender: "Male", department: "General OPD", time: "11:30 AM", type: "Consultation", status: "Confirmed", color: "purple" },
];

const patients = [
    { id: "ODH-10024", name: "Ama Mensah", age: 32, gender: "Female", phone: "+233 24 000 1024", lastVisit: "Today", condition: "General check-up", status: "Active" },
    { id: "ODH-10025", name: "Kwame Asante", age: 45, gender: "Male", phone: "+233 20 000 1025", lastVisit: "Today", condition: "Hypertension review", status: "Active" },
    { id: "ODH-10026", name: "Akosua Boateng", age: 27, gender: "Female", phone: "+233 55 000 1026", lastVisit: "Yesterday", condition: "Antenatal care", status: "Active" },
    { id: "ODH-10027", name: "Kofi Owusu", age: 61, gender: "Male", phone: "+233 24 000 1027", lastVisit: "12 Dec 2026", condition: "Routine review", status: "Active" },
    { id: "ODH-10028", name: "Efua Addo", age: 38, gender: "Female", phone: "+233 27 000 1028", lastVisit: "10 Dec 2026", condition: "General consultation", status: "Active" },
];

const prescriptions = [
    { id: "RX-3021", patient: "Ama Mensah", medicine: "Paracetamol 500mg", dosage: "1 tablet, when required", date: "26 Dec 2026", status: "Issued" },
    { id: "RX-3022", patient: "Kwame Asante", medicine: "Amlodipine 5mg", dosage: "1 tablet daily", date: "26 Dec 2026", status: "Issued" },
    { id: "RX-3023", patient: "Akosua Boateng", medicine: "Prenatal supplement", dosage: "As prescribed", date: "25 Dec 2026", status: "Pending" },
    { id: "RX-3024", patient: "Kofi Owusu", medicine: "Vitamin D supplement", dosage: "As prescribed", date: "24 Dec 2026", status: "Issued" },
];

const labRequests = [
    { id: "LAB-501", patient: "Kwame Asante", test: "Full Blood Count", requested: "09:10 AM", status: "Processing" },
    { id: "LAB-502", patient: "Ama Mensah", test: "Blood Glucose", requested: "09:25 AM", status: "Completed" },
    { id: "LAB-503", patient: "Kofi Owusu", test: "Lipid Profile", requested: "09:45 AM", status: "Awaiting sample" },
    { id: "LAB-504", patient: "Efua Addo", test: "Malaria Test", requested: "10:05 AM", status: "Processing" },
];

const notificationsSeed = [
    { id: 1, title: "New patient checked in", detail: "Ama Mensah has arrived for her appointment.", time: "5 minutes ago", unread: true, icon: Users },
    { id: 2, title: "Laboratory result available", detail: "Blood Glucose result for Ama Mensah is ready.", time: "25 minutes ago", unread: true, icon: FlaskConical },
    { id: 3, title: "Schedule update", detail: "Your afternoon duty roster has been updated.", time: "1 hour ago", unread: false, icon: CalendarDays },
    { id: 4, title: "Prescription review", detail: "A prescription is waiting for pharmacy processing.", time: "2 hours ago", unread: false, icon: ClipboardList },
];

const cn = (...classes: (string | false | undefined)[]) => classes.filter(Boolean).join(" ");

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return <section className={cn("rounded-2xl border border-border bg-surface shadow-sm", className)}>{children}</section>;
}

function PanelHeading({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
    return (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4">
            <div>
                <h3 className="font-semibold text-foreground">{title}</h3>
                {description && <p className="mt-1 text-sm text-muted">{description}</p>}
            </div>
            {action}
        </div>
    );
}

function Status({ children }: { children: string }) {
    const styles: Record<string, string> = {
        "Checked in": "bg-emerald-500/10 text-emerald-600",
        "In progress": "bg-sky-500/10 text-sky-600",
        Waiting: "bg-amber-500/10 text-amber-600",
        Confirmed: "bg-violet-500/10 text-violet-600",
        Issued: "bg-emerald-500/10 text-emerald-600",
        Pending: "bg-amber-500/10 text-amber-600",
        Completed: "bg-emerald-500/10 text-emerald-600",
        Processing: "bg-sky-500/10 text-sky-600",
        "Awaiting sample": "bg-amber-500/10 text-amber-600",
        Active: "bg-emerald-500/10 text-emerald-600",
    };
    return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-medium", styles[children] || "bg-surface-secondary text-muted")}>{children}</span>;
}

function Avatar({ initials, size = "md" }: { initials: string; size?: "sm" | "md" | "lg" }) {
    return (
        <div className={cn(
            "flex shrink-0 items-center justify-center rounded-xl bg-primary/10 font-semibold text-primary",
            size === "sm" ? "h-8 w-8 text-xs" : size === "lg" ? "h-12 w-12 text-sm" : "h-10 w-10 text-xs"
        )}>{initials}</div>
    );
}

function StatCard({ label, value, note, icon: Icon, trend, tone = "primary" }: {
    label: string; value: string; note: string; icon: typeof Users; trend?: string; tone?: string;
}) {
    const tones: Record<string, string> = {
        primary: "bg-primary/10 text-primary",
        green: "bg-emerald-500/10 text-emerald-600",
        amber: "bg-amber-500/10 text-amber-600",
        purple: "bg-violet-500/10 text-violet-600",
    };
    return (
        <Panel className="p-5 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm text-muted">{label}</p>
                    <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{value}</p>
                </div>
                <div className={cn("rounded-xl p-3", tones[tone])}><Icon size={20} /></div>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs text-muted">
                {trend && <span className="inline-flex items-center gap-1 font-semibold text-emerald-600"><ArrowUpRight size={13} />{trend}</span>}
                <span>{note}</span>
            </div>
        </Panel>
    );
}

function SearchBox({ value, onChange, placeholder = "Search..." }: { value: string; onChange: (value: string) => void; placeholder?: string }) {
    return (
        <div className="flex h-10 min-w-0 items-center gap-2 rounded-xl border border-border bg-background px-3">
            <Search size={16} className="shrink-0 text-muted" />
            <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted" />
        </div>
    );
}

export default function StaffWorkspace({
    initialSection = "overview",
}: {
    initialSection?: StaffSection;
}) {
    const [section, setSection] = useState<StaffSection>(initialSection);
    const [search, setSearch] = useState("");
    const [appointmentFilter, setAppointmentFilter] = useState("All");
    const [selectedPatient, setSelectedPatient] = useState<(typeof patients)[number] | null>(null);
    const [notifications, setNotifications] = useState(notificationsSeed);
    const [activeConsultation, setActiveConsultation] = useState(appointments[0]);
    const [clinicalNote, setClinicalNote] = useState("");
    const [showNoteSaved, setShowNoteSaved] = useState(false);
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [activeModal, setActiveModal] = useState<"appointment" | "prescription" | "lab" | null>(null);
    const [actionMessage, setActionMessage] = useState("");

    const [appointmentRecords, setAppointmentRecords] = useState(appointments);
    const [prescriptionRecords, setPrescriptionRecords] = useState(prescriptions);
    const [labRecords, setLabRecords] = useState(labRequests);

    const [appointmentForm, setAppointmentForm] = useState({
        patient: "",
        date: "2026-12-26",
        time: "12:00",
        department: "General OPD",
        type: "Consultation",
    });

    const [prescriptionForm, setPrescriptionForm] = useState({
        patient: "",
        medicine: "",
        dosage: "",
    });

    const [labForm, setLabForm] = useState({
        patient: "",
        test: "",
    });

    const filteredAppointments = useMemo(() => appointmentRecords.filter(item => {
        const matchesSearch = `${item.name} ${item.id} ${item.department}`.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = appointmentFilter === "All" || item.status === appointmentFilter;
        return matchesSearch && matchesFilter;
    }), [appointmentRecords, search, appointmentFilter]);

    const filteredPatients = useMemo(() => patients.filter(item =>
        `${item.name} ${item.id} ${item.phone}`.toLowerCase().includes(search.toLowerCase())
    ), [search]);

    const filteredPrescriptions = useMemo(() => prescriptionRecords.filter(item =>
        `${item.patient} ${item.medicine} ${item.id}`.toLowerCase().includes(search.toLowerCase())
    ), [prescriptionRecords, search]);

    const unreadCount = notifications.filter(n => n.unread).length;
    const current = navigation.find(item => item.id === section)!;

    function changeSection(id: Section) {
        setSection(id);
        setSearch("");
        setMobileNavOpen(false);
    }

    function markAllRead() {
        setNotifications(old => old.map(item => ({ ...item, unread: false })));
    }

    function renderOverview() {
        return (
            <>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard label="Appointments today" value="24" note="4 more than yesterday" icon={CalendarDays} trend="+20%" />
                    <StatCard label="Patients attended" value="18" note="Of 24 scheduled today" icon={Users} tone="green" />
                    <StatCard label="Pending consultations" value="06" note="Across your department" icon={Stethoscope} tone="amber" />
                    <StatCard label="Lab requests" value="12" note="3 results awaiting review" icon={FlaskConical} tone="purple" />
                </div>

                <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
                    <Panel>
                        <PanelHeading title="Today's appointments" description="Your patient queue for Friday, 26 December 2026" action={<button onClick={() => changeSection("appointments")} className="text-sm font-medium text-primary hover:underline">View all</button>} />
                        <div className="divide-y divide-border">
                            {appointmentRecords.slice(0, 5).map(item => (
                                <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <Avatar initials={item.initials} />
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-foreground">{item.name}</p>
                                            <p className="mt-1 text-xs text-muted">{item.id} · {item.type}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-foreground">{item.time}</p>
                                            <p className="mt-1 text-xs text-muted">{item.department}</p>
                                        </div>
                                        <Status>{item.status}</Status>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Panel>

                    <div className="space-y-5">
                        <Panel>
                            <PanelHeading title="Your shift" description="Today's duty information" />
                            <div className="p-5">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted">General OPD</p>
                                        <p className="mt-1 text-xl font-semibold text-foreground">Morning shift</p>
                                    </div>
                                    <div className="rounded-xl bg-primary/10 p-3 text-primary"><Clock3 size={22} /></div>
                                </div>
                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    <div className="rounded-xl bg-background p-3"><p className="text-xs text-muted">Start time</p><p className="mt-1 font-semibold text-foreground">08:00 AM</p></div>
                                    <div className="rounded-xl bg-background p-3"><p className="text-xs text-muted">End time</p><p className="mt-1 font-semibold text-foreground">02:00 PM</p></div>
                                </div>
                                <div className="mt-4 flex items-center justify-between text-sm"><span className="text-muted">Shift progress</span><span className="font-medium text-foreground">68%</span></div>
                                <div className="mt-2 h-2 overflow-hidden rounded-full bg-background"><div className="h-full w-[68%] rounded-full bg-primary" /></div>
                            </div>
                        </Panel>

                        <Panel>
                            <PanelHeading title="Pending tasks" description="Items that need your attention" />
                            <div className="space-y-4 p-5">
                                {[
                                    ["Review laboratory results", "3 reports awaiting review", FlaskConical],
                                    ["Complete consultation notes", "2 notes incomplete", FileText],
                                    ["Confirm patient follow-ups", "1 follow-up pending", CalendarDays],
                                ].map(([title, detail, Icon]: any) => (
                                    <div key={title} className="flex items-start gap-3">
                                        <div className="rounded-lg bg-amber-500/10 p-2 text-amber-600"><Icon size={17} /></div>
                                        <div><p className="text-sm font-medium text-foreground">{title}</p><p className="mt-1 text-xs text-muted">{detail}</p></div>
                                    </div>
                                ))}
                            </div>
                        </Panel>
                    </div>
                </div>

                <Panel>
                    <PanelHeading title="Department activity" description="A quick snapshot of today's department operations" />
                    <div className="grid gap-4 p-5 sm:grid-cols-3">
                        <div className="flex items-center gap-3"><div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600"><CheckCircle2 size={20} /></div><div><p className="text-xl font-semibold text-foreground">18</p><p className="text-xs text-muted">Patients attended</p></div></div>
                        <div className="flex items-center gap-3"><div className="rounded-xl bg-sky-500/10 p-3 text-sky-600"><Activity size={20} /></div><div><p className="text-xl font-semibold text-foreground">06</p><p className="text-xs text-muted">Consultations in queue</p></div></div>
                        <div className="flex items-center gap-3"><div className="rounded-xl bg-violet-500/10 p-3 text-violet-600"><ClipboardList size={20} /></div><div><p className="text-xl font-semibold text-foreground">09</p><p className="text-xs text-muted">Prescriptions issued</p></div></div>
                    </div>
                </Panel>
            </>
        );
    }

    function renderAppointments() {
        return (
            <Panel>
                <PanelHeading title="Appointments" description="Review and manage your scheduled patient visits" action={
                    <button
                        type="button"
                        onClick={() => {
                            setActionMessage("");
                            setActiveModal("appointment");
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground"
                    >
                        <Plus size={16} /> New appointment
                    </button>
                } />
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <SearchBox value={search} onChange={setSearch} placeholder="Search patient or appointment ID..." />
                    <select value={appointmentFilter} onChange={e => setAppointmentFilter(e.target.value)} className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none">
                        {["All", "Checked in", "In progress", "Waiting", "Confirmed"].map(x => <option key={x}>{x}</option>)}
                    </select>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left text-sm">
                        <thead className="bg-background text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-3">Patient</th><th className="px-5 py-3">Appointment</th><th className="px-5 py-3">Department</th><th className="px-5 py-3">Time</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Action</th></tr></thead>
                        <tbody className="divide-y divide-border">
                            {filteredAppointments.map(item => <tr key={item.id} className="hover:bg-background/70">
                                <td className="px-5 py-4"><div className="flex items-center gap-3"><Avatar initials={item.initials} size="sm" /><div><p className="font-medium text-foreground">{item.name}</p><p className="text-xs text-muted">{item.id}</p></div></div></td>
                                <td className="px-5 py-4 text-muted">{item.type}</td><td className="px-5 py-4 text-muted">{item.department}</td><td className="px-5 py-4 text-foreground">{item.time}</td><td className="px-5 py-4"><Status>{item.status}</Status></td>
                                <td className="px-5 py-4"><button onClick={() => { setActiveConsultation(item); changeSection("consultations"); }} className="font-medium text-primary hover:underline">Open</button></td>
                            </tr>)}
                            {filteredAppointments.length === 0 && <tr><td colSpan={6} className="px-5 py-10 text-center text-muted">No appointments match your search.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </Panel>
        );
    }

    function renderPatients() {
        return (
            <>
                <Panel>
                    <PanelHeading title="Patient directory" description="Find patient records and view their basic details" />
                    <div className="p-5"><SearchBox value={search} onChange={setSearch} placeholder="Search by name, patient ID or phone..." /></div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px] text-left text-sm">
                            <thead className="bg-background text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-3">Patient</th><th className="px-5 py-3">Patient ID</th><th className="px-5 py-3">Age / Gender</th><th className="px-5 py-3">Last visit</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Details</th></tr></thead>
                            <tbody className="divide-y divide-border">
                                {filteredPatients.map(p => <tr key={p.id} className="hover:bg-background/70">
                                    <td className="px-5 py-4"><div className="flex items-center gap-3"><Avatar initials={p.name.split(" ").map(n => n[0]).join("")} size="sm" /><div><p className="font-medium text-foreground">{p.name}</p><p className="text-xs text-muted">{p.phone}</p></div></div></td>
                                    <td className="px-5 py-4 text-muted">{p.id}</td><td className="px-5 py-4 text-muted">{p.age} / {p.gender}</td><td className="px-5 py-4 text-muted">{p.lastVisit}</td><td className="px-5 py-4"><Status>{p.status}</Status></td>
                                    <td className="px-5 py-4"><button onClick={() => setSelectedPatient(p)} className="font-medium text-primary hover:underline">View record</button></td>
                                </tr>)}
                            </tbody>
                        </table>
                    </div>
                </Panel>
                {selectedPatient && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelectedPatient(null)}>
                    <div className="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
                        <div className="flex items-start justify-between"><div className="flex items-center gap-3"><Avatar initials={selectedPatient.name.split(" ").map(n => n[0]).join("")} size="lg" /><div><h3 className="font-semibold text-foreground">{selectedPatient.name}</h3><p className="text-sm text-muted">{selectedPatient.id}</p></div></div><button onClick={() => setSelectedPatient(null)} className="rounded-lg p-2 text-muted hover:bg-background"><X size={18} /></button></div>
                        <div className="mt-6 grid grid-cols-2 gap-3">{[["Age", String(selectedPatient.age)], ["Gender", selectedPatient.gender], ["Phone", selectedPatient.phone], ["Last visit", selectedPatient.lastVisit], ["Record status", selectedPatient.status], ["Recent visit", selectedPatient.condition]].map(([k, v]) => <div key={k} className="rounded-xl bg-background p-3"><p className="text-xs text-muted">{k}</p><p className="mt-1 text-sm font-medium text-foreground">{v}</p></div>)}</div>
                        <p className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-muted">Demo patient information for interface preview only.</p>
                    </div>
                </div>}
            </>
        );
    }

    function renderConsultations() {
        return (
            <div className="grid gap-5 xl:grid-cols-[0.9fr_1.4fr]">
                <Panel>
                    <PanelHeading title="Patient queue" description="Select a patient to open the consultation workspace" />
                    <div className="divide-y divide-border">
                        {appointmentRecords.filter(a => a.status !== "Confirmed").map(item => <button key={item.id} onClick={() => { setActiveConsultation(item); setClinicalNote(""); setShowNoteSaved(false); }} className={cn("flex w-full items-center gap-3 px-4 py-4 text-left transition hover:bg-background", activeConsultation.id === item.id && "bg-primary/5")}>
                            <Avatar initials={item.initials} /><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{item.name}</p><p className="mt-1 text-xs text-muted">{item.id} · {item.time}</p></div><Status>{item.status}</Status>
                        </button>)}
                    </div>
                </Panel>
                <Panel>
                    <PanelHeading title="Consultation workspace" description="Clinical notes interface · Demo mode" />
                    <div className="space-y-5 p-5">
                        <div className="flex items-center gap-3 rounded-xl bg-background p-4"><Avatar initials={activeConsultation.initials} size="lg" /><div><p className="font-semibold text-foreground">{activeConsultation.name}</p><p className="mt-1 text-xs text-muted">{activeConsultation.id} · {activeConsultation.age} years · {activeConsultation.gender}</p></div><div className="ml-auto"><Status>{activeConsultation.status}</Status></div></div>
                        <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-border p-4"><p className="text-xs text-muted">Department</p><p className="mt-1 font-medium text-foreground">{activeConsultation.department}</p></div><div className="rounded-xl border border-border p-4"><p className="text-xs text-muted">Visit type</p><p className="mt-1 font-medium text-foreground">{activeConsultation.type}</p></div></div>
                        <div><label className="mb-2 block text-sm font-medium text-foreground">Clinical notes</label><textarea value={clinicalNote} onChange={e => { setClinicalNote(e.target.value); setShowNoteSaved(false); }} rows={6} placeholder="Enter consultation notes for this demo record..." className="w-full rounded-xl border border-border bg-background p-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary" /></div>
                        {showNoteSaved && <p className="flex items-center gap-2 text-sm text-emerald-600"><CheckCircle2 size={16} /> Demo note saved in this page session.</p>}
                        <div className="flex flex-wrap justify-end gap-2"><button onClick={() => { setClinicalNote(""); setShowNoteSaved(false); }} className="rounded-xl border border-border px-4 py-2 text-sm text-foreground hover:bg-background">Clear</button><button onClick={() => setShowNoteSaved(true)} disabled={!clinicalNote.trim()} className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40">Save demo note</button></div>
                        <p className="text-xs text-muted">This is a visual prototype. Do not enter real patient information.</p>
                    </div>
                </Panel>
            </div>
        );
    }

    function renderPrescriptions() {
        return <Panel><PanelHeading title="Prescriptions" description="Review medication orders created during consultations" action={
            <button
                type="button"
                onClick={() => {
                    setActionMessage("");
                    setActiveModal("prescription");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground"
            >
                <Plus size={16} /> New prescription
            </button>
        } /><div className="p-5"><SearchBox value={search} onChange={setSearch} placeholder="Search patient, medicine or prescription ID..." /></div><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-background text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-3">Prescription</th><th className="px-5 py-3">Patient</th><th className="px-5 py-3">Medication</th><th className="px-5 py-3">Dosage</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Status</th></tr></thead><tbody className="divide-y divide-border">{filteredPrescriptions.map(p => <tr key={p.id}><td className="px-5 py-4 font-medium text-foreground">{p.id}</td><td className="px-5 py-4 text-muted">{p.patient}</td><td className="px-5 py-4 text-foreground">{p.medicine}</td><td className="px-5 py-4 text-muted">{p.dosage}</td><td className="px-5 py-4 text-muted">{p.date}</td><td className="px-5 py-4"><Status>{p.status}</Status></td></tr>)}</tbody></table></div></Panel>;
    }

    function renderLaboratory() {
        return <Panel><PanelHeading title="Laboratory requests" description="Track investigations and laboratory result status" action={
            <button
                type="button"
                onClick={() => {
                    setActionMessage("");
                    setActiveModal("lab");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground"
            >
                <Plus size={16} /> Request test
            </button>
        } /><div className="grid gap-3 border-b border-border p-5 sm:grid-cols-3"><div className="rounded-xl bg-background p-4"><p className="text-xs text-muted">Total requests</p><p className="mt-1 text-2xl font-semibold text-foreground">12</p></div><div className="rounded-xl bg-background p-4"><p className="text-xs text-muted">Processing</p><p className="mt-1 text-2xl font-semibold text-foreground">05</p></div><div className="rounded-xl bg-background p-4"><p className="text-xs text-muted">Results ready</p><p className="mt-1 text-2xl font-semibold text-foreground">04</p></div></div><div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-background text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-3">Request ID</th><th className="px-5 py-3">Patient</th><th className="px-5 py-3">Test</th><th className="px-5 py-3">Requested</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Action</th></tr></thead><tbody className="divide-y divide-border">{labRecords.map(l => <tr key={l.id}><td className="px-5 py-4 font-medium text-foreground">{l.id}</td><td className="px-5 py-4 text-muted">{l.patient}</td><td className="px-5 py-4 text-foreground">{l.test}</td><td className="px-5 py-4 text-muted">{l.requested}</td><td className="px-5 py-4"><Status>{l.status}</Status></td><td className="px-5 py-4"><button className="font-medium text-primary hover:underline">View</button></td></tr>)}</tbody></table></div></Panel>;
    }

    function renderSchedule() {
        const days = ["Mon 22", "Tue 23", "Wed 24", "Thu 25", "Fri 26", "Sat 27", "Sun 28"];
        const shifts = [{ time: "08:00 – 09:00", title: "Morning handover", kind: "meeting" }, { time: "09:00 – 11:00", title: "General OPD consultations", kind: "clinic" }, { time: "11:00 – 12:00", title: "Patient reviews", kind: "clinic" }, { time: "12:00 – 01:00", title: "Clinical documentation", kind: "admin" }, { time: "01:00 – 02:00", title: "Department handover", kind: "meeting" }];
        return <Panel><PanelHeading title="My schedule" description="Your weekly duty roster · 22–28 December 2026" action={<button className="rounded-xl border border-border px-3 py-2 text-sm text-foreground">This week <ChevronDown size={14} className="ml-2 inline" /></button>} /><div className="grid grid-cols-7 border-b border-border">{days.map((d, i) => <div key={d} className={cn("border-r border-border px-1 py-4 text-center last:border-r-0", i === 4 && "bg-primary/5")}><p className="text-[10px] text-muted sm:text-xs">{d.split(" ")[0]}</p><p className={cn("mt-1 text-sm font-semibold", i === 4 ? "text-primary" : "text-foreground")}>{d.split(" ")[1]}</p></div>)}</div><div className="space-y-3 p-5">{shifts.map((s, i) => <div key={s.time} className="flex gap-3"><div className="w-28 shrink-0 pt-3 text-xs text-muted">{s.time}</div><div className={cn("flex-1 rounded-xl border p-3", s.kind === "clinic" ? "border-primary/20 bg-primary/5" : s.kind === "meeting" ? "border-violet-500/20 bg-violet-500/5" : "border-border bg-background")}><p className="text-sm font-medium text-foreground">{s.title}</p><p className="mt-1 text-xs text-muted">{i === 1 ? "General OPD · Outpatient department" : i === 2 ? "Patient care and follow-up" : s.kind === "meeting" ? "Staff coordination" : "Administrative task"}</p></div></div>)}</div></Panel>;
    }

    function renderNotifications() {
        return <Panel><PanelHeading title="Notifications" description={`${unreadCount} unread updates`} action={<button onClick={markAllRead} className="text-sm font-medium text-primary hover:underline">Mark all as read</button>} /><div className="divide-y divide-border">{notifications.map(item => { const Icon = item.icon; return <div key={item.id} className={cn("flex gap-3 px-5 py-4", item.unread && "bg-primary/[0.035]")}><div className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 p-2.5 text-primary"><Icon size={20} /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><p className="text-sm font-semibold text-foreground">{item.title}</p>{item.unread && <span className="h-2 w-2 rounded-full bg-primary" />}</div><p className="mt-1 text-sm text-muted">{item.detail}</p><p className="mt-2 text-xs text-muted">{item.time}</p></div>{item.unread && <button onClick={() => setNotifications(old => old.map(n => n.id === item.id ? { ...n, unread: false } : n))} className="self-center rounded-lg p-2 text-muted hover:bg-background" title="Mark as read"><Check size={16} /></button>}</div>; })}</div></Panel>;
    }

    function renderProfile() {
        return <div className="grid gap-5 xl:grid-cols-[1fr_1.5fr]"><Panel><div className="flex flex-col items-center p-7 text-center"><div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-2xl font-semibold text-primary">DO</div><h3 className="mt-4 text-lg font-semibold text-foreground">Dr. Daniel Owusu</h3><p className="mt-1 text-sm text-muted">Medical Officer</p><span className="mt-3 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600">On duty</span><div className="mt-6 w-full space-y-3 border-t border-border pt-5 text-left text-sm"><div className="flex justify-between gap-3"><span className="text-muted">Staff ID</span><span className="font-medium text-foreground">ODH-ST-0018</span></div><div className="flex justify-between gap-3"><span className="text-muted">Department</span><span className="font-medium text-foreground">General OPD</span></div><div className="flex justify-between gap-3"><span className="text-muted">Employment</span><span className="font-medium text-foreground">Full-time</span></div></div></div></Panel><Panel><PanelHeading title="Personal information" description="Your staff profile details" /><div className="grid gap-4 p-5 sm:grid-cols-2">{[["Full name", "Dr. Daniel Owusu"], ["Email address", "daniel.owusu@oda-demo.test"], ["Phone number", "+233 24 000 0018"], ["Designation", "Medical Officer"], ["Department", "General OPD"], ["Staff ID", "ODH-ST-0018"]].map(([label, value]) => <div key={label}><label className="mb-1.5 block text-xs font-medium text-muted">{label}</label><div className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground">{value}</div></div>)}</div><div className="border-t border-border p-5"><p className="text-sm font-medium text-foreground">Account preferences</p><p className="mt-1 text-xs text-muted">Appearance is controlled by the dashboard theme switcher.</p><div className="mt-4 flex items-center justify-between rounded-xl bg-background p-3"><div><p className="text-sm font-medium text-foreground">Profile visibility</p><p className="text-xs text-muted">Demo profile shown in staff workspace</p></div><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600">Visible</span></div></div></Panel></div>;
    }

    const sectionDescriptions: Record<Section, string> = {
        overview: "Your department at a glance. Here's what is happening today.",
        appointments: "Manage your daily patient appointments and queue.",
        patients: "Access patient directory and basic demo records.",
        consultations: "Review patients and prepare consultation notes.",
        prescriptions: "Review prescription records and medication orders.",
        laboratory: "Track laboratory requests and result availability.",
        schedule: "View your weekly duty roster and daily activities.",
        notifications: "Stay informed about important department updates.",
        profile: "View your staff information and account preferences.",
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-primary"><span className="h-2 w-2 rounded-full bg-emerald-500" /> STAFF WORKSPACE <span className="text-muted">/</span> ODA GOVERNMENT HOSPITAL</div>
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{section === "overview" ? "Good morning, Dr. Owusu" : current.label}</h1>
                    <p className="mt-1.5 text-sm text-muted">{sectionDescriptions[section]}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <div className="rounded-xl border border-border bg-surface px-3 py-2 text-sm text-muted"><CalendarDays size={15} className="mr-2 inline" />Friday, 26 December 2026</div>
                    <button onClick={() => changeSection("notifications")} className="relative rounded-xl border border-border bg-surface p-2.5 text-muted hover:text-foreground"><Bell size={18} />{unreadCount > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger" />}</button>
                </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
                {navigation.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => changeSection(item.id)} className={cn("flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition", section === item.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-muted")}><Icon size={15} />{item.label}</button>; })}
            </div>

            {section === "overview" && renderOverview()}
            {section === "appointments" && renderAppointments()}
            {section === "patients" && renderPatients()}
            {section === "consultations" && renderConsultations()}
            {section === "prescriptions" && renderPrescriptions()}
            {section === "laboratory" && renderLaboratory()}
            {section === "schedule" && renderSchedule()}
            {section === "notifications" && renderNotifications()}
            {section === "profile" && renderProfile()}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
                {actionMessage && (
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600">
                        <CheckCircle2 size={17} />
                        {actionMessage}
                        <button
                            onClick={() => setActionMessage("")}
                            className="ml-auto rounded-lg p-1"
                        >
                            <X size={16} />
                        </button>
                    </div>
                )}

                {activeModal && (
                    <div
                        className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
                        onClick={() => setActiveModal(null)}
                    >
                        <div
                            className="my-auto w-full max-w-xl rounded-2xl border border-border bg-surface shadow-2xl"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between border-b border-border px-5 py-4">
                                <div>
                                    <h2 className="text-lg font-semibold text-foreground">
                                        {activeModal === "appointment"
                                            ? "Create New Appointment"
                                            : activeModal === "prescription"
                                                ? "Create Prescription"
                                                : "Request Laboratory Test"}
                                    </h2>
                                    <p className="mt-1 text-sm text-muted">
                                        Create a new sample record.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setActiveModal(null)}
                                    className="rounded-xl p-2 text-muted hover:bg-background"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <form
                                className="space-y-4 p-5"
                                onSubmit={e => {
                                    e.preventDefault();

                                    if (activeModal === "appointment") {
                                        const patient = patients.find(
                                            p => p.id === appointmentForm.patient
                                        );

                                        if (!patient) return;

                                        const [hours, minutes] = appointmentForm.time.split(":");
                                        const hour = Number(hours);

                                        setAppointmentRecords(old => [{
                                            id: `APT-${Date.now().toString().slice(-5)}`,
                                            name: patient.name,
                                            initials: patient.name.split(" ").map(n => n[0]).join(""),
                                            age: patient.age,
                                            gender: patient.gender,
                                            department: appointmentForm.department,
                                            time: `${hour % 12 || 12}:${minutes} ${hour >= 12 ? "PM" : "AM"}`,
                                            type: appointmentForm.type,
                                            status: "Confirmed",
                                            color: "purple",
                                        }, ...old]);

                                        setActionMessage("Appointment created successfully.");
                                    }

                                    if (activeModal === "prescription") {
                                        setPrescriptionRecords(old => [{
                                            id: `RX-${Date.now().toString().slice(-5)}`,
                                            patient: prescriptionForm.patient,
                                            medicine: prescriptionForm.medicine,
                                            dosage: prescriptionForm.dosage,
                                            date: "26 Dec 2026",
                                            status: "Issued",
                                        }, ...old]);

                                        setActionMessage("Prescription created successfully.");
                                    }

                                    if (activeModal === "lab") {
                                        setLabRecords(old => [{
                                            id: `LAB-${Date.now().toString().slice(-4)}`,
                                            patient: labForm.patient,
                                            test: labForm.test,
                                            requested: new Date().toLocaleTimeString("en-US", {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            }),
                                            status: "Processing",
                                        }, ...old]);

                                        setActionMessage("Laboratory request created successfully.");
                                    }

                                    setActiveModal(null);
                                }}
                            >
                                {activeModal === "appointment" && (
                                    <>
                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                                Patient *
                                            </label>
                                            <select
                                                required
                                                value={appointmentForm.patient}
                                                onChange={e => setAppointmentForm({
                                                    ...appointmentForm,
                                                    patient: e.target.value,
                                                })}
                                                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
                                            >
                                                <option value="">Select patient</option>
                                                {patients.map(p => (
                                                    <option key={p.id} value={p.id}>
                                                        {p.name} ({p.id})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div>
                                                <label className="mb-1.5 block text-sm font-medium text-foreground">
                                                    Date
                                                </label>
                                                <input
                                                    required
                                                    type="date"
                                                    value={appointmentForm.date}
                                                    onChange={e => setAppointmentForm({
                                                        ...appointmentForm,
                                                        date: e.target.value,
                                                    })}
                                                    className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-1.5 block text-sm font-medium text-foreground">
                                                    Time
                                                </label>
                                                <input
                                                    required
                                                    type="time"
                                                    value={appointmentForm.time}
                                                    onChange={e => setAppointmentForm({
                                                        ...appointmentForm,
                                                        time: e.target.value,
                                                    })}
                                                    className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                                Department
                                            </label>
                                            <select
                                                value={appointmentForm.department}
                                                onChange={e => setAppointmentForm({
                                                    ...appointmentForm,
                                                    department: e.target.value,
                                                })}
                                                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
                                            >
                                                {["General OPD", "Maternity", "Paediatrics", "Laboratory", "Pharmacy"].map(d => (
                                                    <option key={d}>{d}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                                Appointment type
                                            </label>
                                            <select
                                                value={appointmentForm.type}
                                                onChange={e => setAppointmentForm({
                                                    ...appointmentForm,
                                                    type: e.target.value,
                                                })}
                                                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
                                            >
                                                {["Consultation", "Follow-up", "Review", "Routine check-up"].map(t => (
                                                    <option key={t}>{t}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </>
                                )}

                                {activeModal === "prescription" && (
                                    <>
                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                                Patient *
                                            </label>
                                            <select
                                                required
                                                value={prescriptionForm.patient}
                                                onChange={e => setPrescriptionForm({
                                                    ...prescriptionForm,
                                                    patient: e.target.value,
                                                })}
                                                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
                                            >
                                                <option value="">Select patient</option>
                                                {patients.map(p => (
                                                    <option key={p.id} value={p.name}>{p.name}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                                Medicine *
                                            </label>
                                            <input
                                                required
                                                value={prescriptionForm.medicine}
                                                onChange={e => setPrescriptionForm({
                                                    ...prescriptionForm,
                                                    medicine: e.target.value,
                                                })}
                                                placeholder="Medicine name and strength"
                                                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                                Dosage *
                                            </label>
                                            <textarea
                                                required
                                                rows={3}
                                                value={prescriptionForm.dosage}
                                                onChange={e => setPrescriptionForm({
                                                    ...prescriptionForm,
                                                    dosage: e.target.value,
                                                })}
                                                placeholder="Dosage instructions"
                                                className="w-full rounded-xl border border-border bg-background p-3 text-sm text-foreground"
                                            />
                                        </div>
                                    </>
                                )}

                                {activeModal === "lab" && (
                                    <>
                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                                Patient *
                                            </label>
                                            <select
                                                required
                                                value={labForm.patient}
                                                onChange={e => setLabForm({
                                                    ...labForm,
                                                    patient: e.target.value,
                                                })}
                                                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
                                            >
                                                <option value="">Select patient</option>
                                                {patients.map(p => (
                                                    <option key={p.id} value={p.name}>{p.name}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                                Laboratory test *
                                            </label>
                                            <select
                                                required
                                                value={labForm.test}
                                                onChange={e => setLabForm({
                                                    ...labForm,
                                                    test: e.target.value,
                                                })}
                                                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
                                            >
                                                <option value="">Select test</option>
                                                {[
                                                    "Full Blood Count",
                                                    "Blood Glucose",
                                                    "Malaria Test",
                                                    "Lipid Profile",
                                                    "Urine Analysis",
                                                    "Liver Function Test",
                                                    "Kidney Function Test",
                                                ].map(test => (
                                                    <option key={test}>{test}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </>
                                )}

                                <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
                                    <button
                                        type="button"
                                        onClick={() => setActiveModal(null)}
                                        className="rounded-xl border border-border px-5 py-2.5 text-sm text-foreground hover:bg-background"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                                    >
                                        {activeModal === "appointment"
                                            ? "Create appointment"
                                            : activeModal === "prescription"
                                                ? "Save prescription"
                                                : "Submit test request"}
                                    </button>
                                </div>

                                <p className="text-xs text-muted">
                                    Demo only. No real medical order or hospital record is created.
                                </p>
                            </form>
                        </div>
                    </div>
                )}
                <span>Oda Government Hospital · Staff Workspace</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Demo interface · Sample records only</span>
            </div>
        </div>
    );
}
