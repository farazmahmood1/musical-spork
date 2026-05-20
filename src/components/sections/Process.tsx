import { motion } from "framer-motion"
import { fadeUp, stagger, viewportOnce } from "@/lib/motion"
import { PROCESS_STEPS } from "@/lib/constants"

export function Process() {
  return (
    <motion.section
      id="process"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative bg-bg py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute -right-40 top-1/3 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(63,169,245,0.10), transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <motion.div variants={fadeUp} className="max-w-3xl mb-20 md:mb-28">
          <p className="eyebrow mb-6">How it works</p>
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-text leading-[1.05] tracking-tight">
            From card transfer to{" "}
            <span className="italic text-electric">final master</span>.
          </h2>
        </motion.div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:grid grid-cols-4 gap-10 relative">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div key={step.number} variants={fadeUp} className="relative">
              {i < PROCESS_STEPS.length - 1 && (
                <div
                  aria-hidden
                  className="absolute top-[34px] left-[60%] right-[-30%] h-px bg-gradient-to-r from-electric/50 to-transparent"
                />
              )}
              <p className="font-serif text-5xl lg:text-6xl text-electric/80 font-light mb-6 glow-text">
                {step.number}
              </p>
              <h3 className="font-serif text-2xl lg:text-3xl text-text mb-3">
                {step.title}
              </h3>
              <p className="text-muted-text font-light leading-relaxed text-sm lg:text-base">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden space-y-12">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              variants={fadeUp}
              className="relative pl-16"
            >
              <p className="absolute left-0 top-0 font-serif text-4xl text-electric font-light glow-text">
                {step.number}
              </p>
              {i < PROCESS_STEPS.length - 1 && (
                <div
                  aria-hidden
                  className="absolute left-5 top-12 bottom-[-3rem] w-px bg-gradient-to-b from-electric/50 to-transparent"
                />
              )}
              <h3 className="font-serif text-2xl text-text mb-2">
                {step.title}
              </h3>
              <p className="text-muted-text font-light leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
