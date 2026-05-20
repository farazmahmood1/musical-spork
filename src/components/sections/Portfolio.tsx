import { motion } from "framer-motion"
import { Play, ArrowUpRight } from "lucide-react"
import { fadeUp, stagger, viewportOnce } from "@/lib/motion"
import { PORTFOLIO, BRAND } from "@/lib/constants"
import { Button } from "@/components/ui/button"

export function Portfolio() {
  return (
    <motion.section
      id="portfolio"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative bg-surface py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          variants={fadeUp}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20"
        >
          <div>
            <p className="eyebrow mb-6">Showreel</p>
            <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-text leading-[1.05] tracking-tight">
              Selected <span className="italic text-electric">Edits</span>
            </h2>
          </div>
          <a
            href={BRAND.driveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-electric hover:text-glow transition-colors self-start md:self-end"
          >
            <span>Full Showreel on Drive</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {PORTFOLIO.map((item) => (
            <motion.a
              key={item.id}
              variants={fadeUp}
              href={BRAND.driveLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.title} — ${item.category}`}
              className="group relative aspect-[4/5] overflow-hidden block w-full border border-line hover:border-electric/60 transition-colors focus-visible:outline-none focus-visible:border-electric"
            >
              {/* TODO: replace with real client thumbnails */}
              <img
                src={item.image}
                alt={`${item.title} — ${item.category}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
              <div className="absolute inset-0 bg-electric/0 group-hover:bg-electric/15 transition-colors duration-500" />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="inline-flex items-center justify-center size-14 rounded-full electric-grad text-bg glow-soft">
                  <Play className="size-5 fill-current ml-0.5" />
                </span>
              </div>

              {/* Bottom meta */}
              <div className="absolute left-0 right-0 bottom-0 p-4 md:p-5">
                <p className="text-[10px] uppercase tracking-[0.3em] text-electric mb-1">
                  {item.category}
                </p>
                <p className="font-serif text-text text-lg md:text-xl leading-tight">
                  {item.title}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div variants={fadeUp} className="mt-16 text-center">
          <Button
            asChild
            size="lg"
            className="electric-grad text-bg hover:opacity-90 rounded-full px-8 py-6 text-xs uppercase tracking-[0.3em] font-semibold glow-soft"
          >
            <a
              href={BRAND.driveLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Play className="size-4 mr-2 fill-current" />
              View Full Showreel
            </a>
          </Button>
        </motion.div>
      </div>
    </motion.section>
  )
}
