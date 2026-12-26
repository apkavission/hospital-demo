import { InnerPage } from "@/components/public/inner-page";
import { ContactForm } from "@/components/public/contact-form";
import { MapPin, Info } from "lucide-react";

export default function ContactPage() {
    return (
        <>
            <InnerPage
                eyebrow="Contact"
                title="How can we help you?"
                description="Find general location information and explore the demonstration enquiry form."
                notice="The official hospital phone number, email address, postal address, emergency contact details and opening hours have not yet been verified. They must be added before this page is published."
                sections={[
                    {
                        title: "Location",
                        description: "Akim Oda, Ghana. The exact official street address and directions should be confirmed before publication.",
                    },
                    {
                        title: "Official contact details",
                        description: "Verified phone numbers, email addresses and public enquiry channels will be displayed here when provided by the hospital.",
                    },
                ]}
            />

            <section className="px-5 pb-24 sm:px-8 lg:px-12">
                <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-2">
                    <div className="rounded-[24px] border border-border bg-surface p-8">
                        <MapPin size={30} className="text-primary" />
                        <h2 className="mt-6 text-2xl font-semibold text-foreground">
                            Hospital location
                        </h2>
                        <p className="mt-3 text-sm leading-7 text-muted">
                            Akim Oda, Ghana
                        </p>

                        <div className="mt-8 flex items-start gap-3 rounded-xl bg-primary/5 p-4">
                            <Info className="mt-0.5 shrink-0 text-primary" size={18} />
                            <p className="text-xs leading-6 text-muted">
                                Exact address, map pin and directions should be verified
                                before linking visitors to navigation services.
                            </p>
                        </div>
                    </div>

                    <ContactForm />
                </div>
            </section>
        </>
    );
}