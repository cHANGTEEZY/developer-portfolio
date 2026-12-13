import About from "@/components/about/About";
import { Experience } from "@/components/experience/Experience";
import Navbar from "@/components/navbar/Navbar";
import { LayoutWrapper } from "@/components/shell";
import { HeroCanvasGate } from "@/components/hero/HeroCanvasGate";
import { HeroCopy } from "@/components/hero/HeroCopy";
import Expertise from "@/components/expertise/Expertise";
import Footer from "@/components/footer/Footer";
import Work from "@/components/work/Work";
import Services from "@/components/services/Services";
import DarkModeToggle from "@/components/DarkModeToggle";
import Process from "@/components/process/Process";
import Contact from "@/components/contact/Contact";

export default function HomePage() {
  return (
    <>
      <main className="flex flex-1 flex-col">
        <LayoutWrapper maxWidth="sm" padding="none">
          <Navbar />
        </LayoutWrapper>
        <LayoutWrapper maxWidth="full" padding="none">
          <div className="relative h-[60dvh] w-full overflow-hidden sm:h-[min(80vh,900px)]">
            <div className="pointer-events-none absolute inset-0 z-0">
              <LayoutWrapper
                maxWidth="full"
                padding="none"
                className="flex h-full min-w-0 items-center"
              >
                <div
                  className="h-full w-full max-w-screen-sm shrink-0 lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl"
                  aria-hidden
                />
              </LayoutWrapper>
            </div>
            <LayoutWrapper
              maxWidth="sm"
              padding="none"
              className="relative z-10 h-full min-w-0 lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl"
            >
              <HeroCanvasGate />
            </LayoutWrapper>
            <div className="pointer-events-none absolute inset-0 z-20 bg-linear-to-r from-background via-background/85 to-transparent" />
            <LayoutWrapper
              maxWidth="sm"
              padding="none"
              className="pointer-events-none absolute inset-0 z-30 flex items-end lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl sm:items-center"
            >
              <div className="pointer-events-auto w-full max-w-xl px-6 pb-8 sm:px-0 sm:pb-0">
                <HeroCopy />
              </div>
            </LayoutWrapper>
          </div>
        </LayoutWrapper>
        <LayoutWrapper maxWidth="sm" padding="none">
          <div className="mt-12">
            <About />
          </div>
          <div className="mt-32">
            <Experience />
          </div>
          <div className="mt-32">
            <Services />
          </div>
          <div className="mt-32">
            <Process />
          </div>
          <div className="mt-32">
            <Expertise />
          </div>
          <div className="mt-32">
            <Contact />
          </div>
        </LayoutWrapper>
      </main>
      <LayoutWrapper maxWidth="full" padding="tight" className="bg-muted/30">
        <div className="rounded-3xl">
          <Work />
          <LayoutWrapper maxWidth="sm" padding="none">
            <Footer />
          </LayoutWrapper>
        </div>
      </LayoutWrapper>

      <DarkModeToggle />
    </>
  );
}
