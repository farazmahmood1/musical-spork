import { motion } from "framer-motion"
import { ChevronDown, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ParticleField } from "@/components/three/ParticleField"
import { Lightning } from "@/components/icons/brand"
import { BRAND } from "@/lib/constants"

export function Hero() {
  return (
    <section
      id="top"
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-bg grain"
    >
      {/* Layered cinematic background */}
      <div className="absolute inset-0 dark-grad" />

      {/* Three.js particle field */}
      <ParticleField className="opacity-90" />

      {/* Top radial glow accent */}
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[120%] h-[60vh] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 70% at center, rgba(63,169,245,0.18), transparent 70%)",
        }}
      />

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-bg pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 md:px-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-electric/30 bg-electric/5 mb-10 backdrop-blur-sm"
        >
          <Lightning className="size-3.5 text-electric" />
          <span className="eyebrow !text-electric/90 !tracking-[0.28em]">
            Wedding Video Editors
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="font-serif font-light text-5xl sm:text-6xl md:text-7xl lg:text-[8.5rem] leading-[0.95] tracking-tight text-text max-w-5xl"
        >
          You shoot.
          <br />
          <span className="italic font-normal bg-gradient-to-br from-electric via-glow to-electric bg-clip-text text-transparent glow-text">
            We handle the edit.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
          className="mt-10 max-w-2xl text-base md:text-lg text-muted-text font-light leading-relaxed"
        >
          Cinematic edits tailored to your style. Fast turnaround.
          Consistent quality. The post-production team for wedding
          filmmakers worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.95 }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-4"
        >
          <Button
            asChild
            size="lg"
            className="electric-grad text-bg hover:opacity-90 rounded-full px-8 py-6 text-xs uppercase tracking-[0.3em] font-semibold glow-soft transition-all hover:scale-[1.02]"
          >
            <a
              href={BRAND.driveLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Play className="size-4 mr-2 fill-current" />
              Watch Showreel
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="bg-transparent border-text/30 text-text hover:bg-text/10 hover:border-text/60 rounded-full px-8 py-6 text-xs uppercase tracking-[0.3em] transition-all"
          >
            <a href="#contact">Start a Project</a>
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-text/50 hover:text-electric transition-colors"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <ChevronDown className="size-6" />
        </motion.span>
      </motion.a>
    </section>
  )
}
