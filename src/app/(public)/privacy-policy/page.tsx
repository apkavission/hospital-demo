import { InnerPage } from "@/components/public/inner-page";

export default function PrivacyPolicyPage() {
    return (
        <InnerPage
            eyebrow="Privacy Policy"
            title="Privacy and information handling"
            description="Understand the demonstration website's approach to information and browser-based data."
            notice="This is a prototype privacy notice, not a legally approved privacy policy. It must be reviewed and adapted to the hospital's actual data practices before public launch."
            sections={[
                {
                    title: "Demonstration data",
                    description:
                        "The appointment enquiry and contact forms in this prototype save sample submissions in the current browser's LocalStorage. They do not transmit information to a hospital server.",
                },
                {
                    title: "Sensitive information",
                    description:
                        "Visitors should not enter real medical records, sensitive health information, passwords or confidential personal information into demonstration forms.",
                },
                {
                    title: "Third-party media",
                    description:
                        "The website may load illustrative images and video from external media providers. Their own privacy and data handling practices may apply.",
                },
                {
                    title: "Production privacy policy",
                    description:
                        "Before launch, the hospital must confirm its actual data collection, retention, access, security, disclosure and contact procedures.",
                },
            ]}
        />
    );
}