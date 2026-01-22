import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { LeadForm } from "@/components/layout/lead-form";
import { Metadata } from "next";
import { Laptop, Video, Share2 } from "lucide-react";

export const metadata: Metadata = {
    title: "Online Tuition for Classes 1–10 | Maths & Science",
    description: "Best online tuition for Maths and Science. Live interactive classes via Zoom/Google Meet. Digital whiteboard teaching. Request a demo class.",
};

export default function OnlineTuitionPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <AppHeader />
            <main className="flex-1">
                <section className="w-full py-12 md:py-24 bg-slate-900 text-white">
                    <div className="container px-4 md:px-6 grid gap-12 lg:grid-cols-2 items-center">
                        <div className="space-y-4">
                            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                                Interactive Online Tuition
                            </h1>
                            <p className="text-lg text-slate-300">
                                Learn from anywhere. Ideal for students in Classes 6–10 who want to save travel time and get expert guidance.
                            </p>
                            <ul className="space-y-4 mt-8">
                                <li className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-600 rounded-full"><Video className="h-5 w-5" /></div>
                                    <span>Live 1-on-1 or Small Batch Classes</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-600 rounded-full"><Laptop className="h-5 w-5" /></div>
                                    <span>Digital Whiteboard for Visual Learning</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-600 rounded-full"><Share2 className="h-5 w-5" /></div>
                                    <span>Screen Sharing & PDF Notes</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-white rounded-xl p-1 text-slate-900 max-w-md mx-auto w-full">
                            <LeadForm />
                        </div>
                    </div>
                </section>
            </main>
            <AppFooter />
        </div>
    );
}
