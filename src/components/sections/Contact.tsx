import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Mail, Send, MessageCircle, ArrowUpRight } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { fadeUp, stagger, viewportOnce } from "@/lib/motion"
import {
  BRAND,
  PROJECT_TYPES,
  FOOTAGE_HOURS,
  SOCIAL_LINKS,
} from "@/lib/constants"
import { Whatsapp } from "@/components/icons/brand"
import { cn } from "@/lib/utils"

const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  studioName: z.string().min(1, "Studio name is required"),
  projectType: z.enum(PROJECT_TYPES, { message: "Choose a project type" }),
  footageHours: z.enum(FOOTAGE_HOURS, {
    message: "Choose approximate footage volume",
  }),
  message: z.string().min(20, "Tell us a little more — at least 20 characters"),
})
type FormValues = z.infer<typeof schema>

export function Contact() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      email: "",
      studioName: "",
      projectType: undefined as unknown as FormValues["projectType"],
      footageHours: undefined as unknown as FormValues["footageHours"],
      message: "",
    },
  })

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = form

  const projectType = watch("projectType")
  const footageHours = watch("footageHours")

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 600))
    toast.success("Message received", {
      description: `Thanks ${data.firstName}. We'll be in touch ${BRAND.responseTime}.`,
    })
    reset()
  }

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
          {/* Left column */}
          <motion.div variants={fadeUp}>
            <p className="eyebrow mb-6">Start a project</p>
            <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-text leading-[1.05] tracking-tight mb-8">
              Let's make your next film{" "}
              <span className="italic text-electric">unforgettable</span>.
            </h2>
            <p className="text-muted-text font-light text-base md:text-lg leading-relaxed mb-10 max-w-md">
              Send us the project details. We'll come back with a quote,
              timeline, and a short sample reel tailored to your studio's house
              style. Or skip the form and message us directly on WhatsApp.
            </p>

            {/* Prominent WhatsApp CTA */}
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
              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center size-9 rounded-full border border-line text-electric shrink-0 mt-0.5">
                  <Mail className="size-4" />
                </span>
                <div>
                  <p className="eyebrow mb-1.5">Email</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-serif text-xl text-text hover:text-electric transition-colors"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center size-9 rounded-full border border-line text-electric shrink-0 mt-0.5">
                  <MessageCircle className="size-4" />
                </span>
                <div>
                  <p className="eyebrow mb-1.5">Response time</p>
                  <p className="font-serif text-xl text-text">
                    We reply {BRAND.responseTime}
                  </p>
                </div>
              </div>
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

          {/* Right column — form */}
          <motion.form
            variants={fadeUp}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-7 p-8 md:p-10 bg-surface border border-line"
          >
            <Field id="firstName" label="First name" error={errors.firstName?.message}>
              <Input
                id="firstName"
                autoComplete="given-name"
                {...register("firstName")}
                className={inputClass(!!errors.firstName)}
              />
            </Field>

            <Field id="email" label="Email" error={errors.email?.message}>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                {...register("email")}
                className={inputClass(!!errors.email)}
              />
            </Field>

            <Field
              id="studioName"
              label="Studio name"
              error={errors.studioName?.message}
            >
              <Input
                id="studioName"
                autoComplete="organization"
                {...register("studioName")}
                className={inputClass(!!errors.studioName)}
              />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              <Field
                id="projectType"
                label="Project type"
                error={errors.projectType?.message}
              >
                <Select
                  value={projectType}
                  onValueChange={(v) =>
                    setValue("projectType", v as FormValues["projectType"], {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger
                    id="projectType"
                    className={cn(selectClass(!!errors.projectType), "w-full")}
                  >
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent className="bg-surface border-line">
                    {PROJECT_TYPES.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field
                id="footageHours"
                label="Footage hours"
                error={errors.footageHours?.message}
              >
                <Select
                  value={footageHours}
                  onValueChange={(v) =>
                    setValue("footageHours", v as FormValues["footageHours"], {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger
                    id="footageHours"
                    className={cn(selectClass(!!errors.footageHours), "w-full")}
                  >
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent className="bg-surface border-line">
                    {FOOTAGE_HOURS.map((h) => (
                      <SelectItem key={h} value={h}>
                        {h}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <Field
              id="message"
              label="Tell us about your project"
              error={errors.message?.message}
            >
              <Textarea
                id="message"
                rows={5}
                {...register("message")}
                className={cn(inputClass(!!errors.message), "min-h-32 resize-y")}
              />
            </Field>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full electric-grad text-bg hover:opacity-90 rounded-full py-7 text-xs uppercase tracking-[0.35em] font-semibold glow-soft transition-all hover:scale-[1.01] disabled:scale-100"
            >
              {isSubmitting ? (
                "Sending…"
              ) : (
                <>
                  <Send className="size-4 mr-2" />
                  Send Message
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </motion.section>
  )
}

// ────────────────────────────────────────────────────────
function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <Label htmlFor={id} className="eyebrow !text-muted-text mb-3 block">
        {label}
      </Label>
      {children}
      {error && (
        <p role="alert" className="mt-2 text-xs text-red-400 font-light">
          {error}
        </p>
      )}
    </div>
  )
}

function inputClass(invalid: boolean) {
  return cn(
    "bg-transparent border-0 border-b border-line rounded-none px-0 h-12 text-base font-light text-text placeholder:text-muted-text/40 shadow-none focus-visible:ring-0 focus-visible:border-electric transition-colors",
    invalid && "border-red-400 focus-visible:border-red-400"
  )
}
function selectClass(invalid: boolean) {
  return cn(
    "bg-transparent border-0 border-b border-line rounded-none px-0 h-12 text-base font-light text-text shadow-none focus-visible:ring-0 focus-visible:border-electric transition-colors",
    invalid && "border-red-400"
  )
}
