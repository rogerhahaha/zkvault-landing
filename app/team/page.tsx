"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Menu,
  X,
  Building2,
  Landmark,
  Rocket,
  Lock,
  CheckCircle2,
  XCircle,
  Copy,
  ExternalLink,
} from "lucide-react"
import { config, truncateAddress } from "@/lib/config"
import { toast } from "sonner"

export default function TeamVaultPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [companyName, setCompanyName] = useState("")

  const navLinks = [
    { label: "Personal", href: "/personal" },
    { label: "Team", href: "/team", active: true },
    { label: "Aggregator", href: "/aggregator" },
    { label: "Yield", href: "/yield" },
    { label: "GitHub", href: "https://github.com/rogerhahaha", external: true },
  ]

  const comparisonRows = [
    { label: "Owner model", personal: "1 owner", team: "3 signers (2/3)" },
    {
      label: "Fast Path (single-sig)",
      personal: { check: true, text: "$100/day limit" },
      team: { check: false, text: "collective decision only" },
    },
    {
      label: "Daily limit",
      personal: { check: true },
      team: { check: false },
    },
    { label: "Target stablecoin", personal: "USDCx (personal)", team: "USAD (enterprise)" },
    { label: "Recovery changes", personal: "the owner", team: "one signer (team keeps running)" },
    { label: "Philosophy", personal: "centralized + guardian backstop", team: "distributed + notary recovery" },
  ]

  const roadmapItems = [
    { date: "Q2 2026", title: "V1.8 multi-owner testnet", status: "done" },
    { date: "Q3 2026", title: "V2.x Hybrid design (Option B)", status: "active" },
    { date: "2027 Q1", title: "V2.x testnet + Singapore Pte Ltd", status: "future" },
    { date: "2027 Q2", title: "Mainnet + USAD integration", status: "future" },
  ]

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Thanks! We'll reach out when Team Vault opens to beta.")
    setEmail("")
    setCompanyName("")
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Copied to clipboard")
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
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-300" />
            </span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              Beta · Launching Q1 2027
            </span>
          </div>

          {/* Icon */}
          <div className="rounded-2xl bg-card border border-white/5 p-6 mb-8">
            <Building2
              size={80}
              className="text-slate-300"
              style={{ filter: "drop-shadow(0 0 20px rgba(148, 163, 184, 0.4))" }}
            />
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white text-balance leading-tight mb-6">
            Team Vault
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-[#A0A0B0] max-w-2xl mx-auto mb-4">
            Multi-owner treasury for DAOs and crypto businesses building on Aleo.
          </p>

          {/* Second line */}
          <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-10">
            2/3 signer threshold from day one. Designed for Paxos USAD enterprise stablecoin.
          </p>

          {/* CTA Row */}
          <div className="flex gap-4 flex-col sm:flex-row">
            <a
              href="#waitlist"
              className="bg-white text-black rounded-full px-8 py-3 font-semibold hover:ring-2 hover:ring-slate-400/40 transition-all"
            >
              Join Waitlist →
            </a>
            <a
              href="https://github.com/rogerhahaha/vault_personal"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border border-white/30 text-white rounded-full px-8 py-3 hover:bg-white/5 transition-colors"
            >
              View V1.8 on GitHub →
            </a>
          </div>
        </motion.div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="py-32 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            Who Team Vault is for
          </h2>
          <p className="text-base text-[#A0A0B0] text-center mb-16">
            Built for collective control, not single ownership.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Landmark,
                title: "DAOs",
                body: "3-10 person DAOs managing $50k-5M treasury with on-chain consensus.",
              },
              {
                icon: Rocket,
                title: "Crypto Startups",
                body: "Founder + CFO + investor co-managing company funds. No single key controls the money.",
              },
              {
                icon: Lock,
                title: "Privacy-Conscious Companies",
                body: "Law firms, wealth managers, charitable trusts needing private payroll and vendor payments.",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-card border border-white/5 rounded-2xl p-8"
              >
                <card.icon size={28} className="text-slate-300" />
                <h3 className="text-xl font-bold text-white mt-4">{card.title}</h3>
                <p className="text-sm text-[#A0A0B0] mt-2">{card.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PERSONAL vs TEAM */}
      <section className="py-24 max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            Personal vs Team Vault
          </h2>
          <p className="text-base text-[#A0A0B0] text-center mb-12">
            Different products. Different users. Both private.
          </p>

          <div className="overflow-x-auto">
            <div className="bg-card rounded-2xl border border-white/5 overflow-hidden min-w-[500px]">
              {/* Header */}
              <div className="grid grid-cols-3 divide-x divide-white/5 border-b border-white/5">
                <div className="p-4" />
                <div className="p-4 text-sm font-semibold text-primary">Personal</div>
                <div className="p-4 text-sm font-semibold text-slate-300">Team</div>
              </div>

              {/* Rows */}
              {comparisonRows.map((row, i) => (
                <div
                  key={i}
                  className="grid grid-cols-3 divide-x divide-white/5 border-b border-white/5 last:border-b-0 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="p-4 text-sm text-[#A0A0B0]">{row.label}</div>
                  <div className="p-4 text-sm text-white flex items-center gap-2">
                    {typeof row.personal === "object" && "check" in row.personal ? (
                      <>
                        {row.personal.check ? (
                          <CheckCircle2 size={16} className="text-secondary shrink-0" />
                        ) : (
                          <XCircle size={16} className="text-red-500 shrink-0" />
                        )}
                        {row.personal.text && <span>{row.personal.text}</span>}
                      </>
                    ) : (
                      row.personal
                    )}
                  </div>
                  <div className="p-4 text-sm text-white flex items-center gap-2">
                    {typeof row.team === "object" && "check" in row.team ? (
                      <>
                        {row.team.check ? (
                          <CheckCircle2 size={16} className="text-secondary shrink-0" />
                        ) : (
                          <XCircle size={16} className="text-red-500 shrink-0" />
                        )}
                        {row.team.text && <span>{row.team.text}</span>}
                      </>
                    ) : (
                      row.team
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* V1.8 CREDIBILITY */}
      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white mb-6">
            Already proven on Aleo testnet
          </h2>
          <p className="text-base text-[#A0A0B0] max-w-2xl mx-auto mb-8">
            We deployed V1.8 — a 3-owner + 3-guardian vault — to Aleo testnet in May 2026. The Year 2 V2.x release combines V1.8&apos;s multi-owner model with V2.1&apos;s governance, commitment-hash security, and Safe-style add/remove flexibility.
          </p>

          <div className="bg-card rounded-2xl border border-white/5 p-6 max-w-2xl mx-auto space-y-4">
            {/* Deploy TX */}
            <div className="text-left">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                V1.8 Deploy TX
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <code className="bg-background px-3 py-2 rounded-lg text-sm text-white font-mono">
                  {truncateAddress("at1u849wanj868a097fewamxjshpr9gvh4ky3f3pep07rjkl80xesqsklf2da", 8, 8)}
                </code>
                <button
                  onClick={() => copyToClipboard("at1u849wanj868a097fewamxjshpr9gvh4ky3f3pep07rjkl80xesqsklf2da")}
                  className="p-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Copy size={14} />
                </button>
                <a
                  href="https://explorer.provable.com/transaction/at1u849wanj868a097fewamxjshpr9gvh4ky3f3pep07rjkl80xesqsklf2da"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-secondary hover:text-primary transition-colors"
                >
                  View <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Source */}
            <div className="text-left">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                V1.8 Source
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <code className="bg-background px-3 py-2 rounded-lg text-sm text-white font-mono">
                  github.com/rogerhahaha/vault_personal
                </code>
                <button
                  onClick={() => copyToClipboard("https://github.com/rogerhahaha/vault_personal")}
                  className="p-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Copy size={14} />
                </button>
                <a
                  href="https://github.com/rogerhahaha/vault_personal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-secondary hover:text-primary transition-colors"
                >
                  View <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* TEAM ROADMAP */}
      <section className="py-24 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Team Vault roadmap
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
                      item.status === "done"
                        ? "bg-primary"
                        : item.status === "active"
                        ? "ring-2 ring-slate-400 bg-transparent animate-pulse"
                        : "ring-2 ring-gray-600 bg-transparent"
                    }`}
                  >
                    {item.status === "done" && (
                      <CheckCircle2 size={14} className="text-background" />
                    )}
                  </div>
                  <span className="text-xs font-mono text-muted-foreground mt-3">
                    {item.date}
                  </span>
                  <span
                    className={`text-sm mt-1 text-center px-2 ${
                      item.status === "done" || item.status === "active"
                        ? "text-white"
                        : "text-muted-foreground"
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
                    item.status === "done"
                      ? "bg-primary"
                      : item.status === "active"
                      ? "ring-2 ring-slate-400 bg-transparent animate-pulse"
                      : "ring-2 ring-gray-600 bg-transparent"
                  }`}
                >
                  {item.status === "done" && (
                    <CheckCircle2 size={14} className="text-background" />
                  )}
                </div>
                <div className="ml-4">
                  <span className="text-xs font-mono text-muted-foreground">
                    {item.date}
                  </span>
                  <p
                    className={`text-sm mt-1 ${
                      item.status === "done" || item.status === "active"
                        ? "text-white"
                        : "text-muted-foreground"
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

      {/* WAITLIST + FOOTER */}
      <section id="waitlist" className="py-32 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white text-balance">
            Be the first DAO or business on Team Vault.
          </h2>
          <p className="text-base text-[#A0A0B0] mt-4">
            Tell us a bit about your team — we&apos;ll notify you when Team Vault opens to beta testers.
          </p>

          <form
            onSubmit={handleWaitlistSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mt-10"
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-full bg-card border border-white/10 text-white px-6 py-3 focus:border-slate-400 focus:outline-none flex-1"
            />
            <input
              type="text"
              placeholder="Company / DAO name (optional)"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="rounded-full bg-card border border-white/10 text-white px-6 py-3 focus:border-slate-400 focus:outline-none flex-1"
            />
            <button
              type="submit"
              className="rounded-full bg-white text-black font-semibold px-8 py-3 glow-ring-hover transition-all"
            >
              Join Waitlist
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
