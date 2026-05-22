import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import { fadeUp, stagger, viewportOnce } from "@/lib/motion"
import { BRAND, SOCIAL_LINKS } from "@/lib/constants"
import { Whatsapp } from "@/components/icons/brand"

export function Contact() {
  return (
    <motion.section
      id="contact"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative bg-bg py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(63,169,245,0.10), transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div variants={fadeUp}>
            <p className="eyebrow mb-6">Start a project</p>
            <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-text leading-[1.05] tracking-tight mb-8">
              Let's make your next film{" "}
              <span className="italic text-electric">unforgettable</span>.
            </h2>
            <p className="text-muted-text font-light text-base md:text-lg leading-relaxed mb-10 max-w-md">
              Send us the project details directly on WhatsApp. We'll come back
              with a quote, timeline, and a short sample reel tailored to your
              studio's house style.
            </p>

            <a
              href={BRAND.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 bg-surface border border-line hover:border-electric/60 transition-all hover:bg-surface-2 mb-10"
            >
              <span className="inline-flex items-center justify-center size-12 rounded-full bg-[#25D366] text-white shrink-0">
                <Whatsapp className="size-6" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[10px] uppercase tracking-[0.3em] text-electric mb-1">
                  Fastest reply
                </span>
                <span className="block font-serif text-2xl text-text leading-none">
                  WhatsApp Us
                </span>
                <span className="block text-sm text-muted-text mt-1">
                  {BRAND.whatsappNumber}
                </span>
              </span>
              <ArrowUpRight className="size-5 text-muted-text group-hover:text-electric group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
            </a>

            <div className="space-y-6 text-sm">
              <div>
                <p className="eyebrow mb-3">Find us</p>
                <ul className="flex gap-3">
                  {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="inline-flex items-center justify-center size-11 rounded-full border border-line text-muted-text hover:border-electric hover:text-electric hover:bg-electric/5 transition-colors"
                      >
                        <Icon className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
