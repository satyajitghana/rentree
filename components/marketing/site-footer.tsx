import Link from "next/link"
import { PiInstagramLogoFill, PiXLogoFill, PiLinkedinLogoFill } from "react-icons/pi"

import { Logo } from "@/components/shared/logo"

const productLinks = [
  { label: "Browse Farms", href: "/farms" },
  { label: "Farm Shop", href: "/shop" },
  { label: "Matchmaker", href: "/matchmaker" },
  { label: "Pricing", href: "/pricing" },
] as const

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
] as const

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
] as const

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", icon: PiInstagramLogoFill },
  { label: "X", href: "https://x.com", icon: PiXLogoFill },
  { label: "LinkedIn", href: "https://linkedin.com", icon: PiLinkedinLogoFill },
] as const

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="mb-4 inline-flex items-center gap-2">
              <Logo variant="compact" size="md" className="[&_svg]:text-primary-foreground" />
              <span className="font-display text-2xl font-semibold">rentree</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-background/70">
              From soil to your doorstep. Rent a plot. Rent a tree. Watch it grow.
              Get organic produce delivered fresh from the farm, at fair prices.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-background/50">
              Product
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-background/50">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-background/50">
              Legal
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 sm:flex-row">
          <p className="text-sm text-background/50">
            &copy; 2026 rentree. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/50 transition-colors hover:text-background"
              >
                <link.icon className="size-5" />
                <span className="sr-only">{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
