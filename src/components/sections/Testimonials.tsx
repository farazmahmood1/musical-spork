import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { fadeUp, viewportOnce } from "@/lib/motion"
import { TESTIMONIALS } from "@/lib/constants"
import { cn } from "@/lib/utils"

export function Testimonials() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    setCurrent(api.selectedScrollSnap())
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    api.on("select", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  useEffect(() => {
    if (!api) return
    const id = window.setInterval(() => api.scrollNext(), 7000)
    return () => window.clearInterval(id)
  }, [api])

  return (
    <motion.section
      id="testimonials"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative bg-surface py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/30 to-transparent" />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(63,169,245,0.10), transparent 70%)",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 md:px-10">
        <motion.div variants={fadeUp} className="text-center mb-14 md:mb-20">
          <p className="eyebrow mb-6">Filmmakers we partner with</p>
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-text leading-[1.05] tracking-tight">
            What <span className="italic text-electric">studios</span> say
          </h2>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Carousel
            setApi={setApi}
            opts={{ loop: true, align: "start" }}
            className="w-full"
          >
            <CarouselContent>
              {TESTIMONIALS.map((t, i) => (
                <CarouselItem key={i}>
                  <figure className="text-center px-2 md:px-12">
                    <Quote
                      className="size-10 mx-auto mb-8 text-electric/60"
                      aria-hidden
                    />
                    <blockquote className="font-serif font-light text-2xl md:text-3xl lg:text-[2.5rem] text-text leading-[1.3] tracking-tight">
                      {t.quote}
                    </blockquote>
                    <figcaption className="mt-10">
                      <span className="block text-xs uppercase tracking-[0.3em] text-electric">
                        {t.name}
                      </span>
                      <span className="block mt-2 italic text-muted-text font-light">
                        {t.studio}
                      </span>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious
              className="hidden md:flex left-0 -translate-x-2 bg-transparent border-electric/30 text-text hover:bg-electric hover:text-bg hover:border-electric rounded-full size-12"
              aria-label="Previous testimonial"
            />
            <CarouselNext
              className="hidden md:flex right-0 translate-x-2 bg-transparent border-electric/30 text-text hover:bg-electric hover:text-bg hover:border-electric rounded-full size-12"
              aria-label="Next testimonial"
            />
          </Carousel>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-12">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={current === i}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  current === i
                    ? "w-10 bg-electric glow-soft"
                    : "w-1.5 bg-line hover:bg-muted-text"
                )}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
