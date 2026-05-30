"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { toast } from "sonner"
import {
  Menu,
  X,
  ShieldCheck,
  Building2,
  Workflow,
  TrendingUp,
  CheckCircle2,
  Unlock,
  GitBranch,
  Users,
  Copy,
  ExternalLink,
} from "lucide-react"
import { config, truncateAddress } from "@/lib/config"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function MasterLanding() {
  const [email, setEmail] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Thanks! We'll be in touch as each product launches.")
    setEmail("")
  }

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Copied to clipboard!")
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#0A0A0F]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" width={32} height={32} alt="ZK-Vault" className="rounded-lg" />
            <span className="text-white font-bold text-lg">ZK-Vault</span>
            {config.isTestnet && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400">
                Testnet
              </span>
            )}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/personal" className="text-sm text-white hover:text-[#00FF66] transition-colors">
              Personal
            </Link>
            <Link href="/team" className="text-sm text-white hover:text-[#00FF66] transition-colors">
              Team
            </Link>
            <Link href="/aggregator" className="text-sm text-white hover:text-[#00FF66] transition-colors">
              Aggregator
            </Link>
            <Link href="/yield" className="text-sm text-white hover:text-[#00FF66] transition-colors">
              Yield
            </Link>
            <a
              href="https://github.com/rogerhahaha"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white hover:text-[#00FF66] transition-colors"
            >
              GitHub
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="md:hidden fixed top-16 right-0 bottom-0 w-64 bg-[#13131A] border-l border-white/5 p-6"
          >
            <div className="flex flex-col gap-4">
              <Link
                href="/personal"
                className="text-sm text-white hover:text-[#00FF66] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Personal
              </Link>
              <Link
                href="/team"
                className="text-sm text-white hover:text-[#00FF66] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Team
              </Link>
              <Link
                href="/aggregator"
                className="text-sm text-white hover:text-[#00FF66] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Aggregator
              </Link>
              <Link
                href="/yield"
                className="text-sm text-white hover:text-[#00FF66] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Yield
              </Link>
              <a
                href="https://github.com/rogerhahaha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white hover:text-[#00FF66] transition-colors"
              >
                GitHub
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* HERO */}
      <section className="min-h-screen hero-gradient relative flex items-center justify-center pt-16">
        <div className="absolute inset-0 scanlines" />
        <div className="absolute inset-0 data-dots opacity-30" />

        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-4 text-center"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF66] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF66]"></span>
            </span>
            <span className="text-xs uppercase tracking-wider text-[#6B7280]">
              ZKVAULT · PRIVACY-FIRST FINANCIAL TOOLS ON ALEO
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight mb-6"
          >
            Privacy-first vaults for
            <br />
            <span className="text-[#00FF66]">the Aleo economy.</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-[#A0A0B0] max-w-2xl mx-auto mb-10">
            Personal · Team · Aggregator · Yield — four products, one privacy-first architecture, built for the
            post-USDCx Aleo mainnet.
          </motion.p>

          <motion.button
            variants={fadeInUp}
            onClick={scrollToProducts}
            className="bg-transparent border border-white/30 text-white rounded-full px-8 py-3 hover:bg-white/5 transition-all duration-200"
          >
            Explore Products ↓
          </motion.button>
        </motion.div>
      </section>

      {/* PRODUCT CARDS */}
      <section id="products" className="py-16 md:py-32 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Four products, one architecture.</h2>
          <p className="text-base text-[#A0A0B0]">
            Built incrementally. Start with Personal Vault today, watch the rest unfold.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Vault */}
          <Link href="/personal">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#13131A] border border-white/5 rounded-2xl p-8 hover:-translate-y-1 transition-all duration-200 hover:ring-2 hover:ring-[#00FF66]/30 cursor-pointer h-full"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs px-3 py-1 rounded-full bg-green-500/15 border border-green-500/30 text-green-400">
                  LIVE · V2.1 TESTNET
                </span>
              </div>
              <ShieldCheck size={32} className="text-[#00FF66] neon-glow" />
              <h3 className="text-2xl font-bold text-white mt-4">🛡️ Personal Vault</h3>
              <p className="text-base text-[#A0A0B0] mt-2">
                Your USD stablecoin safe with a built-in credit card. Daily spends single-sig. Large transfers multisig.
                Recovery via guardians.
              </p>
              <ul className="mt-6 space-y-2">
                {["V2.1 deployed on Aleo testnet", "43+ on-chain transactions of evidence", "3 friend-critical security tests passed"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-[#6B7280]">
                      <CheckCircle2 size={14} className="text-[#10B981]" />
                      {item}
                    </li>
                  )
                )}
              </ul>
              <div className="mt-6 flex justify-between items-center">
                <span className="text-xs font-mono text-[#6B7280]">github.com/rogerhahaha/zkvault_personal_v2_1</span>
                <span className="bg-white text-black font-semibold rounded-full px-5 py-2 text-sm">Open App →</span>
              </div>
            </motion.div>
          </Link>

          {/* Team Vault */}
          <Link href="/team">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#13131A] border border-white/5 rounded-2xl p-8 hover:-translate-y-1 transition-all duration-200 hover:ring-2 hover:ring-slate-400/30 cursor-pointer h-full"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs px-3 py-1 rounded-full bg-slate-400/10 border border-slate-400/30 text-slate-300">
                  BETA · Q1 2027
                </span>
              </div>
              <Building2 size={32} className="text-slate-300 drop-shadow-[0_0_8px_rgba(148,163,184,0.4)]" />
              <h3 className="text-2xl font-bold text-white mt-4">🏢 Team Vault</h3>
              <p className="text-base text-[#A0A0B0] mt-2">
                Multi-owner treasury for DAOs and crypto businesses building on Aleo. 2/3 signer threshold from day one.
                Built for Paxos USAD enterprise stablecoin.
              </p>
              <ul className="mt-6 space-y-2">
                {[
                  "V1.8 multi-owner base already deployed (testnet)",
                  "Year 2 relaunch with V2.x security improvements + Safe-style flexibility",
                  "Designed for Paxos USAD enterprise stablecoin",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-[#6B7280]">
                    <CheckCircle2 size={14} className="text-[#10B981]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex justify-between items-center">
                <span className="text-xs font-mono text-[#6B7280]">Safe-flexible + ZK-private + Argent-recovery</span>
                <span className="bg-transparent border border-slate-400/40 text-white rounded-full px-5 py-2 text-sm hover:bg-slate-400/5">
                  Join Waitlist →
                </span>
              </div>
            </motion.div>
          </Link>

          {/* DEX Aggregator */}
          <Link href="/aggregator">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-[#13131A] border border-white/5 rounded-2xl p-8 hover:-translate-y-1 transition-all duration-200 hover:ring-2 hover:ring-violet-400/30 cursor-pointer h-full"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300">
                  PLANNED · 2027
                </span>
              </div>
              <Workflow size={32} className="text-violet-300 drop-shadow-[0_0_8px_rgba(139,92,246,0.4)]" />
              <h3 className="text-2xl font-bold text-white mt-4">🔀 DEX Aggregator</h3>
              <p className="text-base text-[#A0A0B0] mt-2">
                Best price across every Aleo DEX. Routed in milliseconds. Privacy preserved end-to-end via Aleo&apos;s ZK
                rollup.
              </p>
              <ul className="mt-6 space-y-2">
                {[
                  "Routes across Arcane, AlphaSwap, and future Aleo DEXs",
                  "Privacy-preserving order routing",
                  "Coming when Aleo DEX count reaches 4+",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-[#6B7280]">
                    <CheckCircle2 size={14} className="text-[#10B981]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex justify-between items-center">
                <span className="text-xs font-mono text-[#6B7280]">Aleo-native 1inch competitor</span>
                <span className="bg-transparent border border-violet-400/40 text-white rounded-full px-5 py-2 text-sm hover:bg-violet-400/5">
                  Notify Me →
                </span>
              </div>
            </motion.div>
          </Link>

          {/* Yield Aggregator */}
          <Link href="/yield">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-[#13131A] border border-white/5 rounded-2xl p-8 hover:-translate-y-1 transition-all duration-200 hover:ring-2 hover:ring-amber-400/30 cursor-pointer h-full"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300">
                  PLANNED · 2027-2028
                </span>
              </div>
              <TrendingUp size={32} className="text-amber-300 drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]" />
              <h3 className="text-2xl font-bold text-white mt-4">💰 Yield Aggregator</h3>
              <p className="text-base text-[#A0A0B0] mt-2">
                Your stablecoins grow while they sleep — auto-compounded across every Aleo yield protocol.
                Privacy-preserving routing.
              </p>
              <ul className="mt-6 space-y-2">
                {[
                  "Integrates with Pondo + Beta Staking + future LP pools",
                  "Auto-routes to highest-yield strategy",
                  "Built on top of Personal & Team Vaults",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-[#6B7280]">
                    <CheckCircle2 size={14} className="text-[#10B981]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex justify-between items-center">
                <span className="text-xs font-mono text-[#6B7280]">Set and forget. Privately.</span>
                <span className="bg-transparent border border-amber-400/40 text-white rounded-full px-5 py-2 text-sm hover:bg-amber-400/5">
                  Notify Me →
                </span>
              </div>
            </motion.div>
          </Link>
        </div>
      </section>

      {/* ECOSYSTEM POSITIONING */}
      <section className="py-16 md:py-24 max-w-4xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Built for the post-USDCx Aleo economy.</h2>
          <p className="text-base text-[#A0A0B0] max-w-3xl mx-auto mt-4">
            ZKVault isn&apos;t speculating on Aleo&apos;s future — the infrastructure is already live. Circle deployed USDCx via
            xReserve on testnet in December 2025. Paxos USAD is on the way. Shield Wallet launched February 2026.
            We&apos;re building the vaults to hold these tokens.
          </p>

          <div className="grid grid-cols-2 md:flex md:flex-wrap md:justify-center gap-4 md:gap-6 mt-12">
            {[
              { emoji: "🅰️", name: "Aleo", label: "Layer-1 + ZK rollup" },
              { emoji: "ⓒ", name: "Circle", label: "USDCx (USDC-backed)" },
              { emoji: "ⓟ", name: "Paxos", label: "USAD enterprise stablecoin" },
              { emoji: "🛡️", name: "Provable", label: "Shield Wallet (official)" },
            ].map((item) => (
              <div
                key={item.name}
                className="bg-[#13131A] border border-white/5 rounded-xl px-6 py-4 text-center"
              >
                <span className="text-lg">{item.emoji}</span>
                <span className="text-sm font-mono text-white ml-2">{item.name}</span>
                <p className="text-xs text-[#6B7280] mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* TRUSTLESS ARCHITECTURE */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">ZKVault Labs holds zero protocol privileges.</h2>
          <p className="text-base text-[#A0A0B0] max-w-3xl mx-auto mt-4">
            Your vault is YOUR contract. We can&apos;t pause it, modify it, or access it. We just maintain the frontend you
            optionally use.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Unlock,
              title: "No Protocol Admin Keys",
              body: "No upgrade keys, no pause keys, no fee collection address. The protocol contract is immutable post-deploy.",
            },
            {
              icon: GitBranch,
              title: "Open Source MIT",
              body: "Smart contract code AND frontend code on GitHub. Anyone can read, fork, audit, or self-host.",
            },
            {
              icon: Users,
              title: "Per-User Contracts",
              body: "Each vault is its own contract deployment. Designed following Gnosis Safe's regulatory-safe per-user pattern.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#13131A] border border-white/5 rounded-2xl p-8"
            >
              <item.icon size={32} className="text-[#00FF66] neon-glow" />
              <h3 className="text-xl font-bold text-white mt-4">{item.title}</h3>
              <p className="text-sm text-[#A0A0B0] mt-2">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ON-CHAIN PROOF */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#0A0A0F] to-[#0d0d14]">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">On-chain evidence, not vaporware.</h2>
            <p className="text-base text-[#A0A0B0] mt-4">
              Every claim above maps to verifiable on-chain transactions across our deployed contracts.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#13131A] rounded-2xl border border-white/5 p-6 md:p-8"
          >
            <div className="space-y-6">
              {[
                {
                  label: "PERSONAL VAULT V2.1 — PROGRAM ADDRESS",
                  value: config.vaultAddress,
                  link: "https://explorer.provable.com/program/zkvault_personal_v2_1.aleo",
                },
                {
                  label: "PERSONAL VAULT V2.1 — DEPLOY TX",
                  value: config.deployTx,
                  link: config.explorerBase + config.deployTx,
                },
                {
                  label: "TEAM VAULT V1.8 — PROGRAM ADDRESS",
                  value: "vault_personal.aleo (Year 2 relaunch)",
                  link: "https://explorer.provable.com/program/vault_personal.aleo",
                },
              ].map((row) => (
                <div key={row.label}>
                  <p className="text-xs uppercase tracking-wider text-[#6B7280] mb-2">{row.label}</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <code className="bg-[#0A0A0F] px-3 py-2 rounded-lg text-sm text-white font-mono">
                      {truncateAddress(row.value, 12, 8)}
                    </code>
                    <button
                      onClick={() => copyToClipboard(row.value)}
                      className="p-2 text-[#6B7280] hover:text-[#00FF66] transition-colors"
                      aria-label="Copy to clipboard"
                    >
                      <Copy size={14} />
                    </button>
                    <a
                      href={row.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-[#10B981] hover:text-[#00FF66] transition-colors"
                    >
                      View <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {[
              { value: "43+", label: "testnet tx" },
              { value: "2", label: "contracts deployed" },
              { value: "5", label: "public GitHub repos" },
              { value: "3", label: "critical tests PASSED" },
            ].map((metric) => (
              <div
                key={metric.label}
                className="bg-[#13131A] rounded-full px-6 py-3 border border-white/10 flex items-center gap-2"
              >
                <span className="text-white font-bold">{metric.value}</span>
                <span className="text-[#6B7280] text-sm">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP TIMELINE */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">What we&apos;re building.</h2>
          <p className="text-base text-[#A0A0B0] mt-4">
            Personal first (live). Then Team. Then Aggregator. Then Yield.
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden md:block relative">
          <div className="absolute top-3 left-0 right-0 h-0.5 bg-white/10" />
          <div className="flex items-start">
            {[
              { date: "Q2 2026", title: "Personal V2.1 testnet", status: "done" },
              { date: "Q3 2026", title: "UI + dashboards live", status: "done" },
              { date: "Q4 2026", title: "Personal mainnet", status: "active" },
              { date: "2027 Q1", title: "Team Vault launch", status: "future" },
              { date: "2027 Q3", title: "Aggregator alpha", status: "future" },
              { date: "2027 Q4", title: "Yield alpha", status: "future" },
            ].map((milestone, i) => (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex-1 flex flex-col items-center"
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    milestone.status === "done"
                      ? "bg-[#00FF66]"
                      : milestone.status === "active"
                        ? "ring-2 ring-[#00FF66] bg-transparent animate-pulse"
                        : "ring-2 ring-gray-500 bg-transparent"
                  }`}
                >
                  {milestone.status === "done" && <CheckCircle2 size={14} className="text-black" />}
                </div>
                <p className="text-xs font-mono text-[#6B7280] mt-3">{milestone.date}</p>
                <p
                  className={`text-sm font-medium mt-1 text-center ${
                    milestone.status === "future" ? "text-[#6B7280]" : "text-white"
                  }`}
                >
                  {milestone.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden relative pl-8">
          <div className="absolute top-0 bottom-0 left-3 w-0.5 bg-white/10" />
          {[
            { date: "Q2 2026", title: "Personal V2.1 testnet", status: "done" },
            { date: "Q3 2026", title: "UI + dashboards live", status: "done" },
            { date: "Q4 2026", title: "Personal mainnet", status: "active" },
            { date: "2027 Q1", title: "Team Vault launch", status: "future" },
            { date: "2027 Q3", title: "Aggregator alpha", status: "future" },
            { date: "2027 Q4", title: "Yield alpha", status: "future" },
          ].map((milestone) => (
            <div key={milestone.title} className="relative mb-6">
              <div
                className={`absolute -left-5 w-6 h-6 rounded-full flex items-center justify-center ${
                  milestone.status === "done"
                    ? "bg-[#00FF66]"
                    : milestone.status === "active"
                      ? "ring-2 ring-[#00FF66] bg-transparent animate-pulse"
                      : "ring-2 ring-gray-500 bg-transparent"
                }`}
              >
                {milestone.status === "done" && <CheckCircle2 size={14} className="text-black" />}
              </div>
              <p className="text-xs font-mono text-[#6B7280]">{milestone.date}</p>
              <p className={`text-sm font-medium ${milestone.status === "future" ? "text-[#6B7280]" : "text-white"}`}>
                {milestone.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WAITLIST FOOTER CTA */}
      <section className="py-16 md:py-32 max-w-4xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl md:text-4xl font-bold text-white text-balance">
            Privacy-first vaults for the next billion users of Aleo.
          </h2>
          <p className="text-base text-[#A0A0B0] mt-4">
            Join the general waitlist — we&apos;ll notify you as each product launches.
          </p>

          <form
            onSubmit={handleEmailSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mt-10"
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-full bg-[#13131A] border border-white/10 text-white placeholder:text-[#6B7280] px-6 py-3 focus:outline-none focus:border-[#00FF66] transition-colors flex-1"
            />
            <button
              type="submit"
              className="rounded-full bg-white text-black font-semibold px-8 py-3 glow-ring-hover transition-all"
            >
              Join Waitlist
            </button>
          </form>

          <div className="flex justify-center gap-6 mt-10 text-sm text-[#6B7280]">
            <a
              href={config.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00FF66] transition-colors"
            >
              GitHub
            </a>
            <a href="#" className="hover:text-[#00FF66] transition-colors">
              X
            </a>
            <span className="cursor-not-allowed opacity-50">Docs (coming soon)</span>
          </div>
        </motion.div>

        <div className="border-t border-white/5 pt-8 mt-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" width={24} height={24} alt="ZK-Vault" className="rounded" />
            <span className="text-white font-semibold">ZK-Vault</span>
          </div>
          <p className="text-xs text-[#6B7280]">© 2026 ZK-Vault. MIT licensed. Built with care on Aleo.</p>
        </div>
      </section>
    </div>
  )
}
