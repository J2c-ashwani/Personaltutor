import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { LeadForm } from "@/components/layout/lead-form";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Shabana Home Tuition | Request a Call Back",
    description: "Contact for home tuition in Singapura, North Bangalore. Fill the form to request a call back from the tutor personally.",
};

export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <AppHeader />
            <main className="flex-1 container px-4 py-12 md:px-6 md:py-24">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="text-center space-y-4">
                        <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
                        <p className="text-muted-foreground text-lg">
                            We do not display phone numbers publicly to ensure safety and avoid spam.
                            Please fill the form below, and Shabana will call you back personally to discuss your requirements.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                        <div className="flex justify-center">
                            <LeadForm />
                        </div>
                        <div className="space-y-6">
                            <div className="p-6 border rounded-xl bg-slate-50 h-full">
                                <h2 className="text-xl font-semibold mb-4">Location</h2>
                                <p className="mb-4 text-muted-foreground">
                                    Singapura Layout, North Bangalore, Karnataka.
                                </p>
                                {/* Embedded Map for Singapura Area */}
                                <div className="w-full h-[300px] bg-slate-200 rounded-lg overflow-hidden relative">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15545.698715694248!2d77.53450905!3d13.0722247!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae229676766453%3A0xe54eb8971f1f5056!2sSingapura%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen={true}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="absolute inset-0"
                                    ></iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <AppFooter />
        </div>
    );
}
