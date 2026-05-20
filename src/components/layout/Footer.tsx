import { ArrowUpRight } from "lucide-react"
import { BRAND, NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants"
import { Lightning, Whatsapp } from "@/components/icons/brand"

export function Footer() {
  return (
    <footer className="relative bg-bg text-text overflow-hidden border-t border-line">
      {/* Top glow line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/50 to-transparent" />

      {/* Massive low-opacity wordmark */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center select-none"
      >
        <span
          className="font-serif text-[18vw] leading-none whitespace-nowrap bg-gradient-to-br from-electric via-text to-electric bg-clip-text text-transparent"
          style={{ letterSpacing: "0.04em", opacity: 0.06 }}
        >
          {BRAND.name}
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-24 md:pt-32 pb-10">
        {/* Brand mark + tagline */}
        <div className="mb-16 md:mb-20">
          <a
            href="#top"
            className="inline-flex items-center gap-3 group mb-5"
            aria-label={BRAND.name}
          >
            <span className="inline-flex items-center justify-center size-10 rounded-full electric-grad glow-soft text-bg">
              <Lightning className="size-4" />
            </span>
            <span
              className="font-serif text-xl md:text-2xl uppercase text-text"
              style={{ letterSpacing: "0.28em" }}
            >
              {BRAND.name}
            </span>
          </a>
          <p className="font-serif text-2xl md:text-3xl text-muted-text italic max-w-xl">
            {BRAND.tagline}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
          {/* Quick Links */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="eyebrow mb-6">Navigate</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text hover:text-electric transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="eyebrow mb-6">Contact</h3>
            <a
              href={`mailto:${BRAND.email}`}
              className="block text-text hover:text-electric transition-colors mb-3 break-all"
            >
              {BRAND.email}
            </a>
            <a
              href={BRAND.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-text hover:text-electric transition-colors mb-4"
            >
              <Whatsapp className="size-4 text-[#25D366]" />
              {BRAND.whatsappNumber}
            </a>
            <p className="text-sm text-muted-text">
              Replies {BRAND.responseTime}
            </p>
          </div>

          {/* Showreel */}
          <div>
            <h3 className="eyebrow mb-6">Showreel</h3>
            <a
              href={BRAND.driveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-text hover:text-electric transition-colors"
            >
              View on Drive
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="text-sm text-muted-text mt-3">
              Curated samples of recent edits.
            </p>
          </div>

          {/* Social */}
          <div>
            <h3 className="eyebrow mb-6">Follow</h3>
            <ul className="flex flex-wrap gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex items-center justify-center size-10 rounded-full border border-line text-muted-text hover:border-electric hover:text-electric hover:bg-electric/5 transition-all"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-text mt-4">
              <a
                href={BRAND.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-electric transition-colors"
              >
                {BRAND.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-20 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-text">
            © {new Date().getFullYear()} Stormpixels. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <a
                href="#"
                className="text-xs text-muted-text hover:text-electric transition-colors uppercase tracking-widest"
              >
                Privacy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-xs text-muted-text hover:text-electric transition-colors uppercase tracking-widest"
              >
                Terms
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
