import { BookOpen, GraduationCap, CheckCircle } from "lucide-react";

const features = [
    {
        name: "Qualified Tutor",
        description: "BSc in Biotechnology/Genetics. UPSC & SSC CGL exam preparation background ensures deep concept clarity.",
        icon: GraduationCap,
    },
    {
        name: "Concept Over Rote Learning",
        description: "Focus on understanding the 'Why' and 'How' behind every topic, not just memorizing for exams.",
        icon: BookOpen,
    },
    {
        name: "Personalized Attention",
        description: "Small batches or one-on-one sessions to identify weak areas and build confidence.",
        icon: CheckCircle,
    },
];

export function WhyChooseSection() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-900/50">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Why Choose Shabana?</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            We believe in building a strong foundation that helps students excel not just in exams, but in future competitive environments.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-12">
                    {features.map((feature) => (
                        <div key={feature.name} className="flex flex-col items-center space-y-4 text-center">
                            <div className="p-4 bg-primary/10 rounded-full">
                                <feature.icon className="h-10 w-10 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold">{feature.name}</h3>
                            <p className="text-muted-foreground">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
