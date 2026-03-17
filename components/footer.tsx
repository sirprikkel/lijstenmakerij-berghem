import Link from "next/link"

const footerLinks = [
  { label: "Diensten", href: "#diensten" },
  { label: "Prijzen", href: "#prijzen" },
  { label: "Over Ons", href: "#over-ons" },
  { label: "Galerij", href: "#galerij" },
  { label: "Contact", href: "#contact" },
]

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/lijstenmakerijberghem/" },
  { label: "Instagram", href: "https://www.instagram.com/lijstenmakerberghem/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/joachim-van-dijk-38b134181/" },
]

export function Footer() {
  return (
    <footer className="px-6 py-16 md:px-12 lg:px-20 border-t border-border">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
        <div className="md:col-span-5">
          <Link
            href="/"
            className="text-xs font-medium tracking-[0.3em] uppercase text-foreground"
          >
            Lijstenmakerij Berghem
          </Link>
          <p className="text-sm leading-[1.75] text-muted-foreground mt-5 max-w-xs">
            Ambachtelijke lijstenmakerij aan huis in Berghem. Fotolijsten, schilderijlijsten,
            passe-partouts en restauratie met persoonlijke aandacht.
          </p>
        </div>

        <div className="md:col-span-3 md:col-start-7">
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground/50 mb-5">
            Navigatie
          </p>
          <div className="flex flex-col gap-3">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 md:col-start-11">
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground/50 mb-5">
            Social
          </p>
          <div className="flex flex-col gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pt-8 border-t border-border gap-4">
        <p className="text-[11px] tracking-[0.1em] text-muted-foreground/50">
          {"Lijstenmakerij Berghem. Alle rechten voorbehouden."}
        </p>
        <p className="text-[11px] tracking-[0.1em] text-muted-foreground/50">
          Berghem, gemeente Oss
        </p>
      </div>
    </footer>
  )
}
