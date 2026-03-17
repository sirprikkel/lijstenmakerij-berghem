"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const categories = [
  {
    number: "01",
    title: "Lijsten met Glas",
    description:
      "Voor tekeningen, kaartjes, borduurwerk en meer. Keuze uit diverse profielen: River Smal, Nielsen Aluminium, Ferrox, Living en Ornament. Inclusief helder glas of museum artglas.",
    note: "Passe-partout los: €5,00",
  },
  {
    number: "02",
    title: "Lijsten voor Doeken",
    description:
      "Voor schilderijen en panelen zonder glas. Keuze uit baklijsten, Ferrox metallic en handbewerkte ornamentlijsten van 9 mm tot 92 mm breed.",
    note: "Inclusief ophangbevestiging",
  },
  {
    number: "03",
    title: "Doeken Opspannen",
    description:
      "Uw doek professioneel opgespannen op een spieraam op maat. Klein doek (tot 0,5 m²) op 45 mm lat, groot doek op 65 mm lat. Inclusief ophangbevestiging.",
    note: "Formaten boven 200x200 cm op aanvraag",
  },
  {
    number: "04",
    title: "Offerte Op Maat",
    description:
      "Alle prijzen zijn inclusief professioneel en conserverend inlijsten met zuurvrije materialen. Bel of mail voor een vrijblijvende offerte op maat.",
    note: "Bel 06-24702128",
  },
]

function PricingCard({ category, index }: { category: typeof categories[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.15)

  return (
    <div
      ref={ref}
      className={`bg-background p-8 md:p-12 group transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${(index % 2) * 120}ms` }}
    >
      <div className="flex items-start justify-between mb-10">
        <span className="text-[11px] tracking-[0.15em] text-muted-foreground/40">
          ({category.number})
        </span>
      </div>
      <h3 className="text-xl md:text-2xl font-extralight tracking-tight text-foreground mb-5 group-hover:translate-x-1 transition-transform duration-500">
        {category.title}
      </h3>
      <div className="w-8 h-px bg-border mb-5 group-hover:w-12 transition-all duration-500" />
      <p className="text-sm leading-[1.75] text-muted-foreground max-w-sm mb-4">
        {category.description}
      </p>
      <p className="text-[11px] tracking-[0.15em] uppercase text-muted-foreground/50">
        {category.note}
      </p>
    </div>
  )
}

export function PricingSection() {
  const { ref, isVisible } = useScrollReveal(0.05)

  return (
    <section id="prijzen" className="px-6 py-28 md:px-12 lg:px-20 md:py-36 bg-foreground text-background">
      <div
        ref={ref}
        className={`mb-20 pb-6 border-b border-background/10 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-background/40 mb-3">
          Echt, Eerlijk, Puur en Duurzaam
        </p>
        <h2 className="text-3xl md:text-[2.75rem] font-extralight tracking-tight text-background">
          Prijzen
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-background/10">
        {categories.map((category, index) => (
          <PricingCard key={category.number} category={category} index={index} />
        ))}
      </div>
    </section>
  )
}
