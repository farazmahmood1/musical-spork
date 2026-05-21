import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { fadeUp, stagger, viewportOnce } from "@/lib/motion"

const IMG_TOP =
  "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWRpdGluZyUyMHZpZGVvfGVufDB8fDB8fHww"
const IMG_BOTTOM =
  "https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZWRpdGluZyUyMHZpZGVvfGVufDB8fDB8fHww"

export function About() {
  return (
    <motion.section
      id="about"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative bg-bg py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* Side accent glow */}
      <div
        aria-hidden
        className="absolute -left-40 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(63,169,245,0.10), transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image stack with glow border */}
          <motion.div variants={fadeUp} className="relative">
            <div className="image-hover relative overflow-hidden aspect-[4/5] w-full lg:w-[78%] border border-line glow-soft">
              {/* TODO: replace with real client work */}
              <img
                src={IMG_TOP}
                alt="Colorist refining a wedding film grade in DaVinci Resolve"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent pointer-events-none" />
            </div>
            <div className="image-hover relative overflow-hidden aspect-[4/5] w-[68%] absolute right-0 -bottom-16 lg:-bottom-20 hidden sm:block border border-line glow-soft">
              {/* TODO: replace with real client work */}
              <img
                src={IMG_BOTTOM}
                alt="Wedding film still — couple at blue hour"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div variants={fadeUp} className="lg:pl-8 lg:pt-12">
            <p className="eyebrow mb-6">About Stormpixels</p>
            <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-text leading-[1.05] mb-8 tracking-tight">
              The post-production team{" "}
              <span className="italic text-electric">behind the scenes</span>{" "}
              of the weddings you film.
            </h2>
            <div className="space-y-5 text-muted-text text-base md:text-lg font-light leading-relaxed">
              <p>
                Stormpixels is a remote post-production studio built for wedding
                videographers. We don't shoot the day. We partner with the
                studios who do, then turn raw footage into cinematic films
                with story, color, and sound that hold up on a 65-inch TV
                and a phone screen alike.
              </p>
              <p>
                Story-first edits. Pro-grade color. Sweetened audio. First cuts
                in 14 days. We work behind the scenes so your studio can keep
                shooting, keep selling, and keep its weekends.
              </p>
            </div>
            <a
              href="#why-us"
              className="group inline-flex items-center gap-3 mt-10 text-xs uppercase tracking-[0.28em] text-electric hover:text-glow transition-colors"
            >
              <span>Why Videographers Work With Us</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
