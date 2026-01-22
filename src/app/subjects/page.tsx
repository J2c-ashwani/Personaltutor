import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { LeadForm } from "@/components/layout/lead-form";
import { Metadata } from "next";
import { Check } from "lucide-react";

export const metadata: Metadata = {
    title: "Maths, Science & Social Science Tuition for Classes 1–10",
    description: "Comprehensive tuition for CBSE, ICSE, and State Board. Maths, Physics, Chemistry, Biology, History, Geography, and Civics.",
};

export default function SubjectsPage() {
    const subjects = [
        {
            title: "Mathematics",
            description: "Building a love for numbers.",
            details: ["Arithmetic & Algebra", "Geometry & Mensuration", "Trigonometry (High School)", "Vedic Maths Tricks"],
            color: "text-purple-600",
            bg: "bg-purple-50",
        },
        {
            title: "Science",
            description: "Physics, Chemistry, Biology.",
            details: ["Conceptual Understanding", "Diagram Practice", "Scientific Principles", "Real-world Applications"],
            color: "text-green-600",
            bg: "bg-green-50",
        },
        {
            title: "Social Science",
            description: "History, Geography, Civics.",
            details: ["Map Work", "Timeline Analysis", "Current Affairs Context", "Story-based Learning"],
            color: "text-orange-600",
            bg: "bg-orange-50",
        },
    ];

    return (
        <div className="flex min-h-screen flex-col">
            <AppHeader />
            <main className="flex-1 container px-4 py-12 md:px-6 md:py-24">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h1 className="text-4xl font-bold tracking-tight mb-4">Subjects & Classes</h1>
                    <p className="text-lg text-muted-foreground">
                        We cover Classes 1 to 10 for CBSE, ICSE, and Karnataka State Board.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3 mb-16">
                    {subjects.map((sub) => (
                        <div key={sub.title} className={`p-8 rounded-xl border ${sub.bg}`}>
                            <h2 className={`text-2xl font-bold mb-2 ${sub.color}`}>{sub.title}</h2>
                            <p className="text-muted-foreground mb-6">{sub.description}</p>
                            <ul className="space-y-3">
                                {sub.details.map((item) => (
                                    <li key={item} className="flex items-center gap-2 text-sm font-medium">
                                        <Check className={`h-4 w-4 ${sub.color}`} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="bg-slate-900 text-white rounded-2xl p-8 md:p-12 lg:flex items-center justify-between gap-8">
                    <div className="lg:w-1/2 space-y-4">
                        <h2 className="text-2xl md:text-3xl font-bold">Ready to improve your grades?</h2>
                        <p className="text-slate-300">
                            Book a free demo class today and experience the difference in teaching methodology.
                            We assess the student&apos;s current level and create a tailored plan.
                        </p>
                    </div>
                    <div className="lg:w-1/3 mt-8 lg:mt-0 bg-white rounded-xl p-1 text-slate-900">
                        <LeadForm />
                    </div>
                </div>
            </main>
            <AppFooter />
        </div>
    );
}
