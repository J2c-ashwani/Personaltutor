import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/layout/lead-form";

export function HeroSection() {
    return (
        <section className="relative w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-blue-50 to-white dark:from-slate-950 dark:to-slate-900 border-b">
            <div className="container px-4 md:px-6">
                <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
                    <div className="flex flex-col justify-center space-y-4">
                        <div className="space-y-2">
                            <span className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
                                Singapura & North Bangalore
                            </span>
                            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                                Concept-Based Home & Online Tuition
                            </h1>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl">
                                Expert Maths, Science & Social Science tuition for Classes 1–10.
                                Personalized guidance by Shabana (MSc/BSc, UPSC Trained).
                            </p>
                        </div>
                        <div className="flex flex-col gap-2 min-[400px]:flex-row">
                            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                                <Link href="#contact-form">Request a Call Back</Link>
                            </Button>
                            <Button asChild variant="outline" size="lg">
                                <Link href="/contact">Book Free Demo Class</Link>
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            * Teaching in Hindi, English, and Kannada.
                        </p>
                    </div>

                    <div className="flex justify-center lg:justify-end" id="contact-form">
                        <LeadForm />
                    </div>
                </div>
            </div>
        </section>
    );
}
