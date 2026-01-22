import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, Microscope, Globe } from "lucide-react";

export function SubjectsSection() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Subjects Offered</h2>
                    <p className="max-w-[700px] text-muted-foreground md:text-xl">
                        Comprehensive tuition for Classes 1 to 10 across CBSE, ICSE, and State Boards.
                    </p>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    <Card className="border-t-4 border-t-purple-500 hover:shadow-lg transition-shadow">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <Calculator className="h-6 w-6 text-purple-600" />
                            </div>
                            <CardTitle>Mathematics</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-4">
                                From basic arithmetic to complex geometry and algebra. We make Maths easy and fear-free.
                            </p>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Classes 1-10</li>
                                <li>Vedic Maths tricks</li>
                                <li>Problem-solving skills</li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="border-t-4 border-t-green-500 hover:shadow-lg transition-shadow">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <Microscope className="h-6 w-6 text-green-600" />
                            </div>
                            <CardTitle>Science</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-4">
                                Physics, Chemistry, and Biology taught with real-life examples and diagrams.
                            </p>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Classes 1-10</li>
                                <li>Concept visualization</li>
                                <li>Diagram practice</li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="border-t-4 border-t-orange-500 hover:shadow-lg transition-shadow">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="p-2 bg-orange-100 rounded-lg">
                                <Globe className="h-6 w-6 text-orange-600" />
                            </div>
                            <CardTitle>Social Science</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-4">
                                History, Geography, and Civics taught as stories to improve retention and understanding.
                            </p>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Classes 1-10</li>
                                <li>Map pointing</li>
                                <li>Timeline understanding</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
