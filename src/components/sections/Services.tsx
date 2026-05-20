import { motion } from "framer-motion"
import { fadeUp, stagger, viewportOnce } from "@/lib/motion"
import { SERVICES } from "@/lib/constants"

export function Services() {
  return (
    <motion.section
      id="services"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative bg-surface py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* Hairline top + bottom */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-electric/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <motion.div variants={fadeUp} className="max-w-3xl mb-16 md:mb-24">
          <p className="eyebrow mb-6">What we edit</p>
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-text leading-[1.05] tracking-tight">
            Four formats.{" "}
            <span className="italic text-electric">One story</span> for each.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map((service) => (
            <motion.article
              key={service.number}
              variants={fadeUp}
              className="group relative bg-bg border border-line hover:border-electric/50 transition-colors duration-500"
            >
              <div className="image-hover overflow-hidden aspect-[4/5] relative">
                {/* TODO: replace with real client work */}
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
                <span className="absolute top-4 left-4 font-serif text-electric text-base tracking-wider">
                  {service.number}
                </span>
              </div>
              <div className="p-6 md:p-7">
                <h3 className="font-serif text-2xl md:text-[28px] text-text leading-tight mb-3 group-hover:text-electric transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-text text-sm font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
              {/* Hover glow accent */}
              <div className="absolute inset-x-0 bottom-0 h-px bg-electric scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700" />
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
