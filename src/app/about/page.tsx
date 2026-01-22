import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { LeadForm } from "@/components/layout/lead-form";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Shabana - Home Tutor in Singapura, Bangalore",
    description: "Experienced BSc graduate with UPSC training. Specializing in concept-based teaching for Maths & Science. Learn more about my teaching philosophy.",
};

export default function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <AppHeader />
            <main className="flex-1 container px-4 py-12 md:px-6 md:py-24">
                <div className="grid gap-12 lg:grid-cols-2">
                    <div className="space-y-6">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight mb-4">About Shabana</h1>
                            <p className="text-lg text-muted-foreground">
                                Dedicated educator with a passion for simplifying complex concepts.
                            </p>
                        </div>

                        <div className="prose dark:prose-invert">
                            <h3>Education & Background</h3>
                            <ul>
                                <li><strong>BSc in Biotechnology, Biochemistry & Genetics:</strong> Strong scientific foundation.</li>
                                <li><strong>UPSC Aspirant (3 Years):</strong> Developed deep discipline, analytical thinking, and concept clarity.</li>
                                <li><strong>SSC CGL Preparation:</strong> Mastered competitive-level Mathematics and reasoning.</li>
                            </ul>

                            <h3>Teaching Philosophy</h3>
                            <p>
                                My approach is simple: <strong>Concept &gt; Marks</strong>.
                                I believe that when a student truly understands the &quot;why&quot; behind a concept, confidence follows, and marks are a natural byproduct.
                                I focus on building a strong foundation that will help students not just in school exams but in future competitive exams like JEE, NEET, and UPSC.
                            </p>

                            <h3>Languages Spoken</h3>
                            <p>Fluent in Hindi, English, and Kannada, ensuring no communication gap with students or parents.</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-start space-y-6 bg-slate-50 p-8 rounded-xl border">
                        <h2 className="text-xl font-semibold text-center">Interested in a Free Demo?</h2>
                        <LeadForm />
                    </div>
                </div>
            </main>
            <AppFooter />
        </div>
    );
}
