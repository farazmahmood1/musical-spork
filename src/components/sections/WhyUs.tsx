import { motion } from "framer-motion"
import { fadeUp, stagger, viewportOnce } from "@/lib/motion"
import { Lightning } from "@/components/icons/brand"
import { BENEFITS } from "@/lib/constants"

export function WhyUs() {
  return (
    <motion.section
      id="why-us"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative bg-bg py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* Diagonal grid background */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(63,169,245,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(63,169,245,0.6) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(63,169,245,0.08), transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          variants={fadeUp}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
        >
          <p className="eyebrow mb-6">Why studios choose us</p>
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-text leading-[1.05] tracking-tight">
            We're not a service.{" "}
            <span className="italic text-electric">We're an extension</span> of
            your studio.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line">
          {BENEFITS.map((b) => (
            <motion.div
              key={b.title}
              variants={fadeUp}
              className="group relative bg-bg p-8 md:p-10 hover:bg-surface transition-colors duration-500"
            >
              <div className="inline-flex items-center justify-center size-11 rounded-full border border-electric/30 bg-electric/5 mb-6 group-hover:border-electric group-hover:bg-electric/10 transition-all duration-500">
                <Lightning className="size-4 text-electric" />
              </div>
              <h3 className="font-serif text-2xl text-text mb-3 group-hover:text-electric transition-colors">
                {b.title}
              </h3>
              <p className="text-muted-text text-sm font-light leading-relaxed">
                {b.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
