import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { LeadForm } from "@/components/layout/lead-form";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Home Tuition in Singapura, North Bangalore | Nearby Tutors",
    description: "Looking for a home tutor near Singapura, Bangalore? Qualified lady tutor available for Classes 1-10. Doorstep tuition in Singapura layout.",
};

export default function LocationPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <AppHeader />
            <main className="flex-1">
                <section className="bg-blue-50 py-12 md:py-24">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-12 lg:grid-cols-2 items-center">
                            <div className="space-y-4">
                                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                                    Home Tuition in Singapura, North Bangalore
                                </h1>
                                <p className="text-lg text-muted-foreground">
                                    Get high-quality, concept-based tuition at your doorstep. No need to travel in traffic.
                                    Safe and secure learning environment with a qualified lady tutor.
                                </p>
                                <div className="p-4 bg-white rounded-lg border shadow-sm">
                                    <h3 className="font-semibold mb-2">Service Areas:</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Singapura Layout, MS Palya, Vidyaranyapura (selected areas), and nearby North Bangalore localities.
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <LeadForm />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-12 container px-4 md:px-6">
                    <h2 className="text-2xl font-bold mb-6">Why Home Tuition?</h2>
                    <div className="grid gap-6 md:grid-cols-3">
                        <div className="p-6 border rounded-lg">
                            <h3 className="font-bold mb-2">Personal Attention</h3>
                            <p className="text-sm text-muted-foreground">
                                1-on-1 focus ensures that the student&apos;s specific doubts and weaknesses are addressed immediately.
                            </p>
                        </div>
                        <div className="p-6 border rounded-lg">
                            <h3 className="font-bold mb-2">Comfort & Safety</h3>
                            <p className="text-sm text-muted-foreground">
                                Learn from the comfort of your home. Parents can monitor the progress directly.
                            </p>
                        </div>
                        <div className="p-6 border rounded-lg">
                            <h3 className="font-bold mb-2">Flexible Doubt Clearing</h3>
                            <p className="text-sm text-muted-foreground">
                                Students can ask questions without hesitation, unlike in large crowded classrooms.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <AppFooter />
        </div>
    );
}
