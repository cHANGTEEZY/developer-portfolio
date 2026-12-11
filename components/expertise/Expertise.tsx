import React from "react"
import AppLogosCarousel from "./Carousel"
import { EXPERTISE } from "./data"

const Expertise = () => {
  return (
    <section className="mb-10 border-b border-muted pb-10">
      <div className="flex flex-col items-center justify-center gap-2">
        <span className="font-mono text-xs text-muted-foreground">
          EXPERTISE
        </span>
        <h3 className="text-2xl font-bold sm:text-3xl">The stack I use</h3>
      </div>

      <AppLogosCarousel />

      <div className="flex flex-col items-center justify-center space-y-10">
        <p className="flex max-w-[500px] px-6 text-center font-sans text-sm leading-relaxed sm:px-0">
          Mobile work is React Native and Expo. Builds go out through EAS. When
          JavaScript cannot reach a device API, I drop into Swift, Kotlin,
          Objective-C, or Java, including inside apps that already have a native
          codebase.
        </p>

        <span className="font-mono text-xs text-muted-foreground">
          Also in the work
        </span>

        <div className="flex max-w-[500px] flex-wrap items-center justify-center gap-2 px-3 sm:px-0">
          {EXPERTISE.map((expertise, index) => (
            <button
              key={index}
              className="rounded-full border border-gray-800 px-2 py-1 font-sans text-xs text-muted-foreground/80 transition-all duration-300 hover:scale-110"
            >
              {expertise}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center">
          <span className="text-center font-mono text-sm text-muted-foreground">
            If the job needs something that is not on this list, describe it.
            Wallet passes, subscriptions, and local-first sync are already work
            I take.
          </span>
        </div>
      </div>
    </section>
  )
}

export default Expertise
