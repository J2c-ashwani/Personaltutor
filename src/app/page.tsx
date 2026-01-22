import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { HeroSection } from "@/components/home/hero-section";
import { WhyChooseSection } from "@/components/home/why-choose";
import { SubjectsSection } from "@/components/home/subjects-section";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex-1">
        <HeroSection />
        <WhyChooseSection />
        <SubjectsSection />

        {/* Local Area Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl mb-4">
              Serving Singapura & North Bangalore
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Local home tuition available in Singapura. Online classes available for students across Karnataka and India.
            </p>
            <div className="w-full h-[300px] bg-slate-200 rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Map Embed Area (Singapura, Bangalore)</p>
              {/* Embed iframe here later if needed, or use image */}
            </div>
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}
