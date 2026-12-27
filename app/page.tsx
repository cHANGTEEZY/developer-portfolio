import About from "@/components/about/About"
import { Experience } from "@/components/experience/Experience"
import Navbar from "@/components/navbar/Navbar"
import { LayoutWrapper } from "@/components/shell"
import { HeroCanvasGate } from "@/components/hero/HeroCanvasGate"
import Expertise from "@/components/expertise/Expertise"
import Footer from "@/components/footer/Footer"
import Work from "@/components/work/Work"
import Services from "@/components/services/Services"
import DarkModeToggle from "@/components/DarkModeToggle"
import Process from "@/components/process/Process"
import Contact from "@/components/contact/Contact"
import JsonLd from "@/components/seo/JsonLd"
import { pageMetadata, siteConfig, siteJsonLd } from "@/lib/site"

export const metadata = {
  ...pageMetadata({
    path: "/",
    title: siteConfig.title,
    description: siteConfig.description,
  }),
  title: { absolute: siteConfig.title },
}

export default function HomePage() {
  return (
    <>
      <main id="top" className="flex flex-1 flex-col">
        <JsonLd data={siteJsonLd()} />
        <LayoutWrapper maxWidth="sm" padding="none">
          <Navbar />
        </LayoutWrapper>
        <LayoutWrapper maxWidth="full" padding="none">
          <div className="relative h-[min(46svh,100vw)] w-full overflow-hidden sm:h-[min(60svh,720px)]">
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
          </div>
        </LayoutWrapper>
        <LayoutWrapper maxWidth="sm" padding="none">
          <div className="mt-6 sm:mt-8">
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
        </LayoutWrapper>
        <LayoutWrapper
          maxWidth="lg"
          padding="none"
          className="mt-32 px-4 sm:px-6"
        >
          <Expertise />
        </LayoutWrapper>
        <LayoutWrapper maxWidth="sm" padding="none">
          <div className="mt-32">
            <Contact />
          </div>
        </LayoutWrapper>
      </main>
      <LayoutWrapper maxWidth="full" padding="tight" className="bg-muted/30">
        <div className="rounded-3xl">
          <Work />
          <Footer />
        </div>
      </LayoutWrapper>

      <DarkModeToggle />
    </>
  )
}
