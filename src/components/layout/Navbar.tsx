import { useEffect, useState } from "react"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Lightning, Whatsapp } from "@/components/icons/brand"
import { BRAND, NAV_LINKS } from "@/lib/constants"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "bg-bg/85 backdrop-blur-md border-b border-line"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#top"
          className="flex items-center gap-2 group"
          aria-label={BRAND.name}
        >
          <span className="inline-flex items-center justify-center size-9 rounded-full electric-grad glow-soft text-bg transition-transform group-hover:scale-110">
            <Lightning className="size-4" />
          </span>
          <span
            className="font-serif text-base md:text-lg uppercase text-text"
            style={{ letterSpacing: "0.28em" }}
          >
            {BRAND.name}
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.22em] text-muted-text hover:text-electric transition-colors focus-visible:text-electric focus-visible:outline-none"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-3">
          <Button
            asChild
            size="sm"
            className="hidden md:inline-flex electric-grad text-bg hover:opacity-90 rounded-full px-5 py-5 text-[10px] uppercase tracking-[0.28em] font-semibold"
          >
            <a
              href={BRAND.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Whatsapp className="size-3.5 mr-1.5" />
              WhatsApp
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="lg:hidden p-2 -mr-2 text-text rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric"
              >
                <Menu className="size-6" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:max-w-md bg-bg border-l border-line text-text"
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <nav className="flex flex-col items-center justify-center h-full gap-7 px-6">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-3xl text-text hover:text-electric transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={BRAND.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-6 inline-flex items-center gap-2 electric-grad text-bg rounded-full px-6 py-3 text-xs uppercase tracking-[0.28em] font-semibold"
                >
                  <Whatsapp className="size-4" />
                  WhatsApp Us
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
