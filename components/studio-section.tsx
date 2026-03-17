"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const stats = [
  { value: "350+", label: "Producten Geleverd" },
  { value: "8", label: "Jaar Ervaring" },
  { value: "100%", label: "Maatwerk" },
]

export function StudioSection() {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal(0.15)
  const { ref: bodyRef, isVisible: bodyVisible } = useScrollReveal(0.1)

  return (
    <section id="over-ons" className="px-6 py-28 md:px-12 lg:px-20 md:py-36 bg-foreground text-background">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28">
        <div
          ref={headRef}
          className={`transition-all duration-1000 ${
            headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-[11px] tracking-[0.3em] uppercase text-background/40 mb-8">
            Over Ons
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-extralight leading-[1.15] tracking-tight text-balance">
            Wij geloven dat zwart staal de meest verfijnde manier is om een interieur te transformeren
          </h2>
        </div>

        <div
          ref={bodyRef}
          className={`flex flex-col justify-end gap-10 transition-all duration-1000 delay-200 ${
            bodyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex flex-col gap-6 max-w-lg">
            <p className="text-sm leading-[1.75] text-background/55">
              Opgericht in 2018, is ZwartStaal een ambachtelijk bedrijf gebouwd op de overtuiging
              dat doordacht ontworpen stalen producten niet alleen ruimtes transformeren, maar ook
              het dagelijks leven verrijken. Ons werk omvat stalen deuren, tafelpoten, fotolijsten
              en wanddecoratie voor particulieren en bedrijven door heel Nederland.
            </p>
            <p className="text-sm leading-[1.75] text-background/55">
              Elk project begint met luisteren. Wij bestuderen de ruimte, het licht, de manier
              waarop mensen zich door een interieur bewegen. Vanuit dit begrip creëren wij
              stalen producten die zowel functioneel als verrassend mooi zijn.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-10 border-t border-background/10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-extralight text-background tracking-tight">
                  {stat.value}
                </p>
                <p className="text-[11px] tracking-[0.1em] uppercase text-background/35 mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
