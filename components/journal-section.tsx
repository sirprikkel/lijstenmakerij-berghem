"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const entries = [
  {
    date: "2024",
    title: "Restauratie antieke lijsten voor Museum Jan Cunen",
    tag: "Museum",
    image: "/galerij-museum.jpg",
  },
  {
    date: "2024",
    title: "Voetbalshirts ingelijst met graveerplaatje",
    tag: "Sport",
    image: "/galerij-voetbalshirt.jpg",
  },
  {
    date: "2023",
    title: "Aquarellen van Hendrik Valk in museumglas",
    tag: "Kunst",
    image: "/galerij-aquarel.jpg",
  },
  {
    date: "2023",
    title: "Groot doek opgespannen op maat spieraam",
    tag: "Doeken",
    image: "/galerij-doek.jpg",
  },
]

function GalleryEntry({
  entry,
  index,
  onSelect,
}: {
  entry: typeof entries[0]
  index: number
  onSelect: (entry: typeof entries[0]) => void
}) {
  const { ref, isVisible } = useScrollReveal(0.1)

  return (
    <button
      ref={ref}
      onClick={() => onSelect(entry)}
      className={`w-full text-left group flex items-start md:items-center justify-between py-7 md:py-8 gap-6 transition-all duration-700 cursor-pointer ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-10 flex-1">
        <span className="text-[11px] tracking-[0.15em] text-muted-foreground/50 shrink-0 w-24 tabular-nums">
          {entry.date}
        </span>
        <h3 className="text-base md:text-lg font-light tracking-tight text-foreground group-hover:text-muted-foreground transition-colors duration-300">
          {entry.title}
        </h3>
      </div>
      <span className="text-[11px] tracking-[0.15em] uppercase text-muted-foreground/40 hidden md:block shrink-0 group-hover:text-foreground transition-colors duration-300">
        {entry.tag}
      </span>
    </button>
  )
}

export function JournalSection() {
  const { ref, isVisible } = useScrollReveal(0.05)
  const [selected, setSelected] = useState<typeof entries[0] | null>(null)

  return (
    <section id="galerij" className="px-6 py-28 md:px-12 lg:px-20 md:py-36">
      <div
        ref={ref}
        className={`mb-20 pb-6 border-b border-border transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground mb-3">
          Recent Werk
        </p>
        <h2 className="text-3xl md:text-[2.75rem] font-extralight tracking-tight text-foreground">
          Galerij
        </h2>
      </div>

      <div className="divide-y divide-border">
        {entries.map((entry, index) => (
          <GalleryEntry
            key={entry.title}
            entry={entry}
            index={index}
            onSelect={setSelected}
          />
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 backdrop-blur-sm cursor-pointer"
          onClick={() => setSelected(null)}
        >
          <button
            onClick={() => setSelected(null)}
            className="absolute top-6 right-6 text-background/60 hover:text-background transition-colors duration-300"
            aria-label="Sluiten"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="max-w-4xl w-full mx-6"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full max-h-[75vh] object-contain"
            />
            <div className="mt-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-light tracking-tight text-background">
                  {selected.title}
                </h3>
                <p className="text-[11px] tracking-[0.15em] uppercase text-background/40 mt-2">
                  {selected.tag} / {selected.date}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
