// All copy and structured data for Stormpixels lives here.
// Edit names, prices, and links without touching components.

import type { ComponentType, SVGProps } from "react"
import {
  Instagram,
  Youtube,
  Vimeo,
  Whatsapp,
} from "@/components/icons/brand"

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

// ─────────────────────────────────────────────────────────────────────
// BRAND
// ─────────────────────────────────────────────────────────────────────
export const BRAND = {
  name: "STORMPIXELS",
  shortName: "STORM",
  tagline: "You shoot. We handle the edit.",
  email: "hello@stormpixels.com",
  whatsappNumber: "+923044539430",
  whatsappLink:
    "https://wa.me/923044539430?text=Hi%20Stormpixels%2C%20I%27d%20like%20to%20discuss%20a%20wedding%20edit%20project.",
  instagramHandle: "@storm.pixels",
  instagramLink: "https://www.instagram.com/storm.pixels",
  driveLink:
    "https://drive.google.com/drive/folders/1hQo34gL-ClYeT-PsmgGAa6Ba0mfZ3Ohv?usp=sharing",
  responseTime: "within 12 hours",
}

// ─────────────────────────────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────────────────────────────
export type NavLink = { label: string; href: string }
export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Work", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
]

// ─────────────────────────────────────────────────────────────────────
// SERVICES (4 cards per new brief)
// ─────────────────────────────────────────────────────────────────────
export type Service = {
  number: string
  title: string
  description: string
  image: string
}
export const SERVICES: Service[] = [
  {
    number: "01",
    title: "Wedding Highlight Films",
    description:
      "A 3–5 minute cinematic recap. Story arc, color graded, audio mixed — the film couples watch on every anniversary.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
  },
  {
    number: "02",
    title: "Teasers & Trailers",
    description:
      "60–90 second hooks built to be shared the same week. Punchy edits, color-matched, ready for Instagram and YouTube.",
    image:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
  },
  {
    number: "03",
    title: "Full-Length Wedding Films",
    description:
      "20–40 minute documentary edits. Ceremony, vows, speeches, dances — paced so couples actually rewatch it.",
    image:
      "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=80",
  },
  {
    number: "04",
    title: "Reels & Social Cuts",
    description:
      "Vertical reels for Instagram, TikTok, and Shorts. Captioned, music-matched, sized for every feed.",
    image:
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=80",
  },
]

// ─────────────────────────────────────────────────────────────────────
// WHY US (benefit grid)
// ─────────────────────────────────────────────────────────────────────
export type Benefit = { title: string; description: string }
export const BENEFITS: Benefit[] = [
  {
    title: "Your Style, Preserved",
    description:
      "We study your past work before frame one. Every cut, grade, and pacing choice mirrors the look your clients booked you for.",
  },
  {
    title: "Fast Turnaround",
    description:
      "First cut in 14 days. Teasers in 72 hours. We move at the speed your social calendar demands.",
  },
  {
    title: "Pro Color & Audio",
    description:
      "DaVinci-graded color, multi-track audio sweetening, and cleaned dialogue — finished to a broadcast standard.",
  },
  {
    title: "Unlimited Revisions",
    description:
      "Frame-accurate notes on a private review link. We iterate until the cut is exactly what you'd have made yourself.",
  },
  {
    title: "Built for Studios",
    description:
      "Volume-friendly. Whether you shoot 10 weddings a year or 100, we scale to match your season.",
  },
  {
    title: "NDA & Source-Safe",
    description:
      "Your raw footage stays your IP. Encrypted transfer, isolated workspaces, automatic purge after delivery.",
  },
]

// ─────────────────────────────────────────────────────────────────────
// PORTFOLIO (8 grid items linking to Drive showreel)
// ─────────────────────────────────────────────────────────────────────
export type PortfolioItem = {
  id: string
  title: string
  category: string
  image: string
}
export const PORTFOLIO: PortfolioItem[] = [
  {
    id: "p1",
    title: "Coastal Vows",
    category: "Highlight Film",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p2",
    title: "Kyoto in Spring",
    category: "Teaser",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p3",
    title: "Cotswolds Manor",
    category: "Feature Film",
    image:
      "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p4",
    title: "Provence Sunset",
    category: "Highlight Film",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p5",
    title: "Udaipur Palace",
    category: "Feature Film",
    image:
      "https://images.unsplash.com/photo-1525772764200-be829a350797?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p6",
    title: "Stockholm Quiet",
    category: "Reels Pack",
    image:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p7",
    title: "Big Sur Elopement",
    category: "Highlight Film",
    image:
      "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p8",
    title: "Mexico City Rooftop",
    category: "Trailer",
    image:
      "https://images.unsplash.com/photo-1522413452208-996ff3f3e740?auto=format&fit=crop&w=900&q=80",
  },
]

// ─────────────────────────────────────────────────────────────────────
// PROCESS (4 steps)
// ─────────────────────────────────────────────────────────────────────
export type ProcessStep = { number: string; title: string; description: string }
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Send Your Footage",
    description:
      "Drop raw files via Google Drive, Frame.io, or WeTransfer. We confirm receipt and lock the timeline within 12 hours.",
  },
  {
    number: "02",
    title: "We Edit In Your Style",
    description:
      "We study your past work, then story-cut, color-grade, and audio-mix. First cut delivered in 14 days.",
  },
  {
    number: "03",
    title: "Review & Refine",
    description:
      "Frame-accurate notes on a private review link. Unlimited rounds until it matches your vision exactly.",
  },
  {
    number: "04",
    title: "Final Delivery",
    description:
      "4K masters, web-ready exports, and vertical social cuts — delivered the same day you sign off.",
  },
]

// ─────────────────────────────────────────────────────────────────────
// TESTIMONIALS (5)
// ─────────────────────────────────────────────────────────────────────
export type Testimonial = { quote: string; name: string; studio: string }
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Stormpixels gave us our weekends back. Their first cut is the one our couples cry to — every single time.",
    name: "Hannah Reid",
    studio: "Pavilion Studios · London",
  },
  {
    quote:
      "We hand off the cards on Monday. By Friday of the following week, we're reviewing a film that feels like ours, only sharper.",
    name: "Marco Vannini",
    studio: "Cosa Films · Florence",
  },
  {
    quote:
      "The audio work alone is worth the engagement. Vows you can actually hear, speeches that breathe. It changed how we sell the day.",
    name: "Yuki Tanabe",
    studio: "North Atelier · Kyoto",
  },
  {
    quote:
      "Their colorist sees the same film we shot. After ten years in the industry, I can tell you that's rare.",
    name: "Élise Marchand",
    studio: "Maison Lumière · Provence",
  },
  {
    quote:
      "We doubled our wedding bookings the year we partnered with Stormpixels. Better edits, faster delivery, happier couples.",
    name: "Daniel Okafor",
    studio: "Lightyear Films · Lagos",
  },
]

// ─────────────────────────────────────────────────────────────────────
// SOCIAL LINKS
// ─────────────────────────────────────────────────────────────────────
export type SocialLink = { label: string; href: string; icon: IconComponent }
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Instagram",
    href: BRAND.instagramLink,
    icon: Instagram,
  },
  { label: "WhatsApp", href: BRAND.whatsappLink, icon: Whatsapp },
  { label: "Vimeo", href: "https://vimeo.com", icon: Vimeo },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube },
]

// ─────────────────────────────────────────────────────────────────────
// CONTACT FORM SELECT OPTIONS
// ─────────────────────────────────────────────────────────────────────
export const PROJECT_TYPES = [
  "Wedding Highlight Film",
  "Teaser / Trailer",
  "Full-Length Wedding Film",
  "Reels & Social Cuts",
  "Multiple",
] as const

export const FOOTAGE_HOURS = [
  "Under 4 hours",
  "4–8 hours",
  "8–12 hours",
  "12+ hours",
] as const
