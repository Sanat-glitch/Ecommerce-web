'use client'

/**
 * About / Brand Page — /about
 * Editorial brand storytelling with scroll-triggered sections
 */

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

// Reusable fade-up wrapper
function FadeUp({ children, delay = 0, className = '' }: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const values = [
  {
    icon: '◇',
    title: 'Natural Fibres Only',
    body: 'Every garment begins with raw materials sourced from certified farms — merino, cashmere, silk, linen. Nothing synthetic.',
  },
  {
    icon: '○',
    title: 'Slow Fashion',
    body: 'Two collections per year, not six. We design for longevity, not for the algorithm.',
  },
  {
    icon: '✦',
    title: 'Atelier Craft',
    body: 'Each piece is cut and assembled in our partner ateliers in Portugal, Italy, and Scotland.',
  },
  {
    icon: '□',
    title: 'Carbon Neutral by 2026',
    body: 'Offset partnerships, renewable energy in production, and a zero-waste dyeing process.',
  },
]

const team = [
  {
    name: 'Isabelle Moreau',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80',
  },
  {
    name: 'Théo Marchetti',
    role: 'Head of Design',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  },
  {
    name: 'Aisha Okonkwo',
    role: 'Sustainability Lead',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────── */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden bg-brand-800">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
          alt="MAISON atelier"
          fill
          className="object-cover opacity-50"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-xs tracking-[0.4em] uppercase mb-5"
          >
            Est. 1994 · New York
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="font-display text-5xl md:text-7xl text-white font-light leading-tight"
          >
            The House of<br />
            <span className="italic text-gold-300">Maison</span>
          </motion.h1>
        </div>
      </section>

      {/* ── Origin story ──────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <FadeUp>
          <div className="relative aspect-[4/5] overflow-hidden bg-brand-100">
            <Image
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80"
              alt="MAISON store interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </FadeUp>
        <div>
          <FadeUp delay={0.1}>
            <p className="text-xs tracking-[0.35em] uppercase text-brand-400 mb-4 gold-line">Our Story</p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <h2 className="font-display text-4xl md:text-5xl font-light text-brand-950 leading-tight mb-6">
              Born in a Manhattan loft. Built for every wardrobe.
            </h2>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="space-y-4 text-sm text-brand-600 leading-relaxed">
              <p>
                In 1994, designer Isabelle Moreau left her position at a Paris couture house with a single conviction:
                that beautifully made clothes shouldn't require a couture budget or a season's worth of patience.
              </p>
              <p>
                She opened the first MAISON shop on a cobbled block in SoHo — a single room, twelve pieces, and a
                philosophy that would define the brand for three decades. Buy less. Buy better. Wear it forever.
              </p>
              <p>
                Today, MAISON operates four flagship stores across New York, Los Angeles, London, and Sydney. The
                philosophy hasn't changed — only the scale.
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.4} className="mt-8">
            <Link
              href="/products"
              className="inline-block bg-brand-950 text-white text-xs tracking-widest uppercase px-8 py-4 hover:bg-brand-800 transition-colors"
            >
              Explore the Collection
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── Values strip ──────────────────────── */}
      <section className="bg-brand-950 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="text-center mb-14">
            <p className="text-xs tracking-[0.35em] uppercase text-brand-400 mb-4">What we stand for</p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-light">
              Our Principles
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <FadeUp key={v.title} delay={i * 0.1}>
                <div className="border border-brand-800 p-8 hover:border-gold-500 transition-colors duration-300 group">
                  <span className="text-gold-500 text-2xl block mb-4 group-hover:scale-110 transition-transform inline-block">
                    {v.icon}
                  </span>
                  <h3 className="text-white text-sm tracking-wider font-medium mb-3">{v.title}</h3>
                  <p className="text-brand-400 text-xs leading-relaxed">{v.body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Craft editorial split ─────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <FadeUp>
            <p className="text-xs tracking-[0.35em] uppercase text-brand-400 mb-4 gold-line">The Making</p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <h2 className="font-display text-4xl md:text-5xl font-light text-brand-950 leading-tight mb-6">
              From fibre to finished garment — nothing is rushed.
            </h2>
          </FadeUp>
          <FadeUp delay={0.25}>
            <div className="space-y-4 text-sm text-brand-600 leading-relaxed">
              <p>
                Our knitwear is milled in the Scottish Borders, where the same looms have run since the Victorian era.
                Our tailoring is cut in Naples, finished by hand with horn buttons and canvassed fronts.
              </p>
              <p>
                Each season, our design team spends weeks in the regions where our fabrics are born —
                visiting the merino farms of New Zealand, the silk farms of Como, the flax fields of Normandy.
              </p>
              <p>
                We believe provenance is the most honest form of storytelling. So we tell it plainly, on every label.
              </p>
            </div>
          </FadeUp>
        </div>
        <FadeUp delay={0.1}>
          <div className="relative aspect-[4/5] overflow-hidden bg-brand-100">
            <Image
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=80"
              alt="Craft atelier"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </FadeUp>
      </section>

      {/* ── Team ──────────────────────────────── */}
      <section className="bg-brand-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="text-center mb-14">
            <p className="text-xs tracking-[0.35em] uppercase text-brand-400 mb-4">The people behind the brand</p>
            <h2 className="font-display text-4xl md:text-5xl text-brand-950 font-light">Meet the Team</h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {team.map((member, i) => (
              <FadeUp key={member.name} delay={i * 0.1}>
                <div className="text-center group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-brand-200 mb-4 mx-auto max-w-[220px]">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      sizes="220px"
                    />
                  </div>
                  <h3 className="font-display text-xl text-brand-950 font-light">{member.name}</h3>
                  <p className="text-xs tracking-widest uppercase text-brand-400 mt-1">{member.role}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Press / Recognition ───────────────── */}
      <section className="py-14 border-t border-brand-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <FadeUp>
            <p className="text-xs tracking-[0.35em] uppercase text-brand-400 mb-10">As seen in</p>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
              {['Vogue', 'The Times', 'WSJ Magazine', 'Monocle', 'Harper\'s Bazaar'].map((pub) => (
                <span key={pub} className="font-display text-lg text-brand-300 hover:text-brand-600 transition-colors cursor-default tracking-wide">
                  {pub}
                </span>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
