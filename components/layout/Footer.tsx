'use client'

/**
 * Footer — brand info, nav columns, social links, legal
 */

import Link from 'next/link'

const footerLinks = {
  Shop: ['Women', 'Men', 'Accessories', 'New Arrivals', 'Sale'],
  Help: ['FAQ', 'Shipping & Returns', 'Size Guide', 'Care Instructions', 'Gift Cards'],
  Brand: ['Our Story', 'Craftsmanship', 'Sustainability', 'Press', 'Careers'],
}

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-300">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

        {/* Brand column */}
        <div className="lg:col-span-2">
          <Link href="/" className="font-display text-2xl tracking-[0.25em] text-white block mb-4">
            MAISON
          </Link>
          <p className="text-sm leading-relaxed text-brand-400 max-w-xs mb-6">
            Premium fashion, thoughtfully made. Each piece is a considered act
            of craft — designed to endure beyond the season.
          </p>

          {/* Social icons */}
          <div className="flex gap-4">
            {['Instagram', 'Pinterest', 'TikTok'].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="text-brand-500 hover:text-gold-400 transition-colors text-xs tracking-widest uppercase"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="text-white text-xs tracking-widest uppercase mb-4 font-medium">{heading}</h3>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l}>
                  <Link
                    href="#"
                    className="text-xs text-brand-400 hover:text-brand-100 transition-colors tracking-wide"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-brand-800" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs text-brand-600 tracking-wide">
          © {new Date().getFullYear()} Maison. All rights reserved.
        </p>
        <div className="flex gap-6">
          {['Privacy Policy', 'Terms of Use', 'Cookie Settings'].map((l) => (
            <Link key={l} href="#" className="text-xs text-brand-600 hover:text-brand-400 transition-colors">
              {l}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
