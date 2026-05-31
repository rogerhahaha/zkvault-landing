"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Menu,
  X,
  TrendingUp,
  Banknote,
  Lock,
  RefreshCw,
  Waves,
  Layers,
  Droplets,
  Search,
  Target,
} from "lucide-react"
import { config } from "@/lib/config"
import { toast } from "sonner"

export default function YieldPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [email, setEmail] = useState("")

  const navLinks = [
    { label: "Personal", href: "/personal" },
    { label: "Team", href: "/team" },
    { label: "Aggregator", href: "/aggregator" },
    { label: "Yield", href: "/yield", active: true },
    { label: "GitHub", href: "https://github.com/rogerhahaha", external: true },
  ]

  const whyYield = [
    {
      icon: Banknote,
      title: "Stop idle money",
      body: "Earn yield on $1k+ stablecoins instead of letting them sit.",
    },
    {
      icon: Lock,
      title: "Privacy advantage",
      body: "Aleo hides your positions — whales can't be front-run on strategy.",
    },
    {
      icon: RefreshCw,
      title: "Auto-compound",
      body: "Rebalance and restake on the optimal cycle, automatically.",
    },
  ]

  const yieldLandscape = [
    {
      icon: Waves,
      title: "Pondo",
      body: "Liquid staking (pALEO). Live.",
    },
    {
      icon: Layers,
      title: "Beta Staking",
      body: "Native staking yield. Live.",
    },
    {
      icon: Droplets,
      title: "Future LPs",
      body: "AlphaSwap + Arcane liquidity pools.",
    },
  ]

  const howItWorks = [
    {
      icon: Search,
      title: "Track",
      body: "Real APYs across every protocol.",
    },
    {
      icon: Target,
      title: "Route",
      body: "To the highest yield within your chosen risk tier.",
    },
    {
      icon: RefreshCw,
      title: "Compound",
      body: "Auto-restake on the optimal cycle.",
    },
  ]

  const roadmapItems = [
    { date: "2027 Q4", title: "Pondo + Beta integration", status: "active" },
    { date: "2028", title: "LP yields (AlphaSwap / Arcane)", status: "future" },
    { date: "2028+", title: "Lending markets", status: "future" },
    { date: "Future", title: "Cross-chain yields", status: "future" },
  ]

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Thanks! We'll let you know when Yield goes live.")
    setEmail("")
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <nav className="sticky top-0 z-50 h-16 bg-[#0A0A0F]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="ZK-Vault"
              width={32}
              height={32}
              className="rounded-lg"
            />
            <span className="text-white font-bold text-lg">ZK-Vault</span>
            {config.isTestnet && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400">
                Testnet
              </span>
            )}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm transition-colors ${
                    link.active ? "text-primary" : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 top-16 bg-[#0A0A0F] z-40 md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) =>
                link.external ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`text-lg transition-colors ${
                      link.active ? "text-primary" : "text-muted-foreground hover:text-primary"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 hero-gradient scanlines data-dots relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
            </span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              Planned · 2027-2028
            </span>
          </div>

          {/* Icon */}
          <div className="rounded-2xl bg-card border border-white/5 p-6 mb-8">
            <TrendingUp
              size={80}
              className="text-amber-300"
              style={{ filter: "drop-shadow(0 0 20px rgba(251, 191, 36, 0.4))" }}
            />
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white text-balance leading-tight mb-6">
            Yield Aggregator
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-[#A0A0B0] max-w-2xl mx-auto mb-4">
            Your stablecoins grow while they sleep.
          </p>

          {/* Second line */}
          <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-10">
            Auto-compounded across every Aleo yield protocol. Privacy-preserving, risk-aware, set and forget.
          </p>

          {/* CTA */}
          <a
            href="#notify"
            className="bg-white text-black rounded-full px-8 py-3 font-semibold hover:ring-2 hover:ring-amber-400/40 transition-all"
          >
            Notify Me →
          </a>
        </motion.div>
      </section>

      {/* WHY YIELD ON ALEO */}
      <section className="py-32 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            Why yield aggregation on Aleo?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyYield.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-card border border-white/5 rounded-2xl p-8"
              >
                <card.icon size={28} className="text-amber-300" />
                <h3 className="text-xl font-bold text-white mt-4">{card.title}</h3>
                <p className="text-sm text-[#A0A0B0] mt-2">{card.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ALEO YIELD LANDSCAPE */}
      <section className="py-24 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            The Aleo yield landscape today
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {yieldLandscape.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-card border border-white/5 rounded-2xl p-8"
              >
                <card.icon size={28} className="text-amber-300" />
                <h3 className="text-xl font-bold text-white mt-4">{card.title}</h3>
                <p className="text-sm text-[#A0A0B0] mt-2">{card.body}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground text-center mt-6">
            Launches when Aleo yield protocols mature.
          </p>
        </motion.div>
      </section>

      {/* OUR APPROACH */}
      <section className="py-24 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            How it works (high level)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorks.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-card border border-white/5 rounded-2xl p-8"
              >
                <step.icon size={28} className="text-amber-300" />
                <h3 className="text-xl font-bold text-white mt-4">{step.title}</h3>
                <p className="text-sm text-[#A0A0B0] mt-2">{step.body}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground text-center mt-6">
            Built on top of Personal & Team Vaults — funds stay custodial to YOU, never to Yield Aggregator.
          </p>
        </motion.div>
      </section>

      {/* ROADMAP */}
      <section className="py-24 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Yield Aggregator roadmap
          </h2>

          {/* Desktop Timeline */}
          <div className="hidden md:flex items-start relative">
            {/* Line */}
            <div className="absolute top-3 left-0 right-0 h-0.5 bg-white/10" />

            {roadmapItems.map((item, i) => (
              <div key={i} className="flex-1 relative">
                {/* Node */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${
                      item.status === "active"
                        ? "ring-2 ring-amber-400 bg-transparent animate-pulse"
                        : "ring-2 ring-gray-600 bg-transparent"
                    }`}
                  />
                  <span className="text-xs font-mono text-muted-foreground mt-3">
                    {item.date}
                  </span>
                  <span
                    className={`text-sm mt-1 text-center px-2 ${
                      item.status === "active" ? "text-white" : "text-muted-foreground"
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden relative pl-8">
            {/* Vertical Line */}
            <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-white/10" />

            {roadmapItems.map((item, i) => (
              <div key={i} className="relative pb-8 last:pb-0">
                {/* Node */}
                <div
                  className={`absolute left-0 w-6 h-6 rounded-full flex items-center justify-center z-10 -translate-x-1/2 ${
                    item.status === "active"
                      ? "ring-2 ring-amber-400 bg-transparent animate-pulse"
                      : "ring-2 ring-gray-600 bg-transparent"
                  }`}
                />
                <div className="ml-4">
                  <span className="text-xs font-mono text-muted-foreground">
                    {item.date}
                  </span>
                  <p
                    className={`text-sm mt-1 ${
                      item.status === "active" ? "text-white" : "text-muted-foreground"
                    }`}
                  >
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* NOTIFY + FOOTER */}
      <section id="notify" className="py-32 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white text-balance">
            Be notified when Yield Aggregator launches.
          </h2>
          <p className="text-base text-[#A0A0B0] mt-4">
            We&apos;ll email you when your stablecoins can start earning.
          </p>

          <form
            onSubmit={handleNotifySubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mt-10"
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-full bg-card border border-white/10 text-white px-6 py-3 focus:border-amber-400 focus:outline-none flex-1"
            />
            <button
              type="submit"
              className="rounded-full bg-white text-black font-semibold px-8 py-3 hover:ring-2 hover:ring-amber-400/40 transition-all"
            >
              Notify Me
            </button>
          </form>

          {/* Links */}
          <div className="flex justify-center gap-6 mt-10 text-sm text-muted-foreground">
            <a
              href={config.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              GitHub
            </a>
            <span>·</span>
            <a href="#" className="hover:text-primary transition-colors">
              X
            </a>
            <span>·</span>
            <span className="opacity-50 cursor-not-allowed">Docs (coming soon)</span>
          </div>

          {/* Footer */}
          <div className="border-t border-white/5 pt-8 mt-16 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="ZK-Vault" width={24} height={24} className="rounded" />
              <span className="text-white font-semibold">ZK-Vault</span>
            </div>
            <p className="text-xs text-muted-foreground">
              © 2026 ZK-Vault. MIT licensed. Built on Aleo.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
