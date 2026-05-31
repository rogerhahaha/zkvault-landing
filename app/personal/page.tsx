"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Wallet,
  Users,
  Zap,
  Clock,
  CheckCircle2,
  Copy,
  ArrowRight,
  ExternalLink,
  Building2,
  Workflow,
  TrendingUp,
} from "lucide-react";
import { config, truncateAddress } from "@/lib/config";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Navigation Component
function Navigation() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0A0A0F]/80 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo + Wordmark + Testnet Chip */}
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="ZK-Vault Logo"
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
          </div>

          {/* Right: Product Nav (aligned with master) — Personal highlighted */}
          <div className="flex items-center gap-6">
            <Link href="/personal" className="text-sm text-[#00FF66] transition-colors hidden sm:block">
              Personal
            </Link>
            <Link href="/team" className="text-sm text-white hover:text-[#00FF66] transition-colors hidden sm:block">
              Team
            </Link>
            <Link href="/aggregator" className="text-sm text-white hover:text-[#00FF66] transition-colors hidden sm:block">
              Aggregator
            </Link>
            <Link href="/yield" className="text-sm text-white hover:text-[#00FF66] transition-colors hidden sm:block">
              Yield
            </Link>
            <a
              href="https://github.com/rogerhahaha"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white hover:text-[#00FF66] transition-colors hidden sm:block"
            >
              GitHub
            </a>
            <Link
              href="/personal/app"
              className="px-5 py-2 rounded-full bg-white text-black font-semibold text-sm glow-ring-hover transition-all"
            >
              Open App <ArrowRight className="inline w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 hero-gradient scanlines data-dots overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF66] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF66]"></span>
          </span>
          <span className="text-sm text-[#A0A0B0] uppercase tracking-wider">
            LIVE ·{" "}
            <span className="font-mono text-[#00FF66]">v2.1.0-rc1</span>
          </span>
        </motion.div>

        {/* Vault Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative mx-auto mb-10 w-[200px] h-[200px] md:w-[280px] md:h-[280px]"
        >
          <div className="absolute inset-0 rounded-full bg-[#00FF66]/10 blur-3xl"></div>
          <Image
            src="/logo.png"
            alt="ZK-Vault"
            width={280}
            height={280}
            className="relative z-10 neon-glow rounded-2xl"
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 text-balance"
        >
          Your USD Stablecoin Safe
          <br />
          <span className="text-[#00FF66]">with a built-in Credit Card.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-[#A0A0B0] mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Daily small spends single-sig. Large transfers multisig. Recovery via
          guardians. Privacy by Aleo&apos;s ZK rollup.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <Link
            href="/personal/app"
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-white text-black font-semibold text-base glow-ring-hover transition-all text-center"
          >
            Open App <ArrowRight className="inline w-4 h-4 ml-1" />
          </Link>
          <a
            href={config.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-transparent text-white font-semibold text-base border border-white/30 hover:bg-white/5 transition-all text-center"
          >
            View on GitHub
          </a>
        </motion.div>

        {/* Trust Signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-3 text-sm text-[#A0A0B0] mb-6"
        >
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            Friend-audited · 3 critical tests passed
          </span>
          <span className="hidden sm:inline text-[#6B7280]">·</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            {config.metrics?.totalTx} on-chain transactions
          </span>
          <span className="hidden sm:inline text-[#6B7280]">·</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            Open source (MIT)
          </span>
        </motion.div>

        {/* Honest Disclosure */}
        {config.isTestnet && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-xs text-[#6B7280]"
          >
            Currently in public testnet · Mainnet 2027 Q1 · Free testnet ALEO
            available
          </motion.p>
        )}
      </div>
    </section>
  );
}

// Why Section
function WhySection() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Vault holds funds, not your wallet",
      description:
        "Funds live in the smart contract. Compromised device? Vault stays intact. Your daily-use key is just an operator, never custodian.",
    },
    {
      icon: Wallet,
      title: "Daily limit, multisig for large",
      description:
        "Spend up to $100/day via single sig. Larger transfers require 2/3 guardian approval. Limits and allowlist upgradable via on-chain governance.",
    },
    {
      icon: Users,
      title: "Social recovery, no seed loss",
      description:
        "Lost owner key? 2/3 guardians can recover ownership to a new address within 72 hours. No seed phrase, no permanent loss.",
    },
  ];

  return (
    <section className="py-32 px-4 bg-[#0A0A0F]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Why ZK-Vault?
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-[#A0A0B0] text-lg">
            Built for the people who actually own their crypto.
          </motion.p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="bg-[#13131A] border border-white/5 rounded-2xl p-8 transition-all hover:border-[#00FF66]/30"
            >
              <feature.icon className="w-8 h-8 text-[#00FF66] mb-6 neon-glow-soft" />
              <h3 className="text-xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-[#A0A0B0] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Transfer Matrix Section
function TransferMatrixSection() {
  const paths = [
    {
      icon: Zap,
      name: "Fast Path",
      tagline: "Daily small USD",
      bullets: [
        "Owner single signature",
        "Within $100 daily limit",
        "USDC/USDT only",
        "~1 second execution",
      ],
    },
    {
      icon: Users,
      name: "Path A: Multisig",
      tagline: "Large amount, any token",
      bullets: [
        "2 of 3 guardians approve",
        "Any ARC-21 token",
        "Immediate execute after consensus",
        "Commitment hash prevents arg swap",
      ],
    },
    {
      icon: Clock,
      name: "Path B: Timelock",
      tagline: "Maximum protection",
      bullets: [
        "2 of 3 guardians approve",
        "Mandatory 72h timelock",
        "Cancelable by guardian veto during window",
        "Maximum safety for unfamiliar tokens",
      ],
    },
  ];

  return (
    <section className="py-32 px-4 bg-[#0A0A0F]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Three paths, one vault
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-[#A0A0B0] text-lg max-w-2xl mx-auto"
          >
            From a $10 daily coffee to a $50k transfer, the same contract
            handles both — with the right level of friction.
          </motion.p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {paths.map((path) => (
            <motion.div
              key={path.name}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="bg-[#13131A] border border-white/5 rounded-2xl p-8 transition-all hover:border-[#00FF66]/30"
            >
              <div className="w-12 h-12 rounded-full bg-[#00FF66]/10 flex items-center justify-center mb-6">
                <path.icon className="w-6 h-6 text-[#00FF66] neon-glow-soft" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{path.name}</h3>
              <p className="text-sm text-[#6B7280] mb-6">{path.tagline}</p>
              <ul className="space-y-3">
                {path.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-sm text-[#A0A0B0]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// On-Chain Proof Section
function OnChainProofSection() {
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard`);
  };

  const proofItems = [
    {
      label: "PROGRAM ADDRESS",
      value: config.vaultAddress,
      link: `https://explorer.provable.com/program/${config.vaultProgram}`,
    },
    {
      label: "DEPLOY TRANSACTION",
      value: config.deployTx,
      link: `${config.explorerBase}${config.deployTx}`,
    },
    {
      label: "SOURCE CODE",
      value: config.githubRepo.replace("https://", ""),
      link: config.githubRepo,
    },
  ];

  const metrics = [
    { value: `${config.metrics?.totalTx}`, label: "testnet tx" },
    { value: `${config.metrics?.functions}`, label: "functions" },
    {
      value: `${config.metrics?.criticalTests}`,
      label: "critical tests PASSED",
    },
    { value: `${config.metrics?.openFindings}`, label: "open findings" },
  ];

  return (
    <section className="py-32 px-4 bg-gradient-to-b from-[#0A0A0F] to-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Verified on Aleo testnet — not vaporware
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-[#A0A0B0] text-lg">
            Every claim above maps to a transaction you can audit yourself.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#13131A] border border-white/5 rounded-2xl p-6 md:p-8 mb-8"
        >
          <div className="space-y-6">
            {proofItems.map((item) => (
              <div key={item.label}>
                <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-2">
                  {item.label}
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  <code
                    className="font-mono text-sm text-white bg-[#0A0A0F] px-3 py-2 rounded-lg"
                    title={item.value}
                  >
                    {truncateAddress(item.value, 16, 10)}
                  </code>
                  <button
                    onClick={() => copyToClipboard(item.value, item.label)}
                    className="p-2 text-[#6B7280] hover:text-[#00FF66] transition-colors"
                    aria-label={`Copy ${item.label}`}
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#10B981] hover:text-[#00FF66] transition-colors flex items-center gap-1"
                  >
                    View <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#13131A] rounded-full px-6 py-3 border border-white/10"
            >
              <span className="text-white font-semibold">{metric.value}</span>{" "}
              <span className="text-[#6B7280]">{metric.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Roadmap Section
function RoadmapSection() {
  const milestones = [
    { date: "2026 Q2", title: "V2.1 testnet", status: "done" as const },
    { date: "2026 Q3", title: "UI + waitlist", status: "active" as const },
    {
      date: "2026 Q4",
      title: "Aleo Foundation Grant",
      status: "future" as const,
    },
    {
      date: "2027",
      title: "Mainnet + Business Vault",
      status: "future" as const,
    },
  ];

  return (
    <section className="py-24 px-4 bg-[#0A0A0F]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-16"
        >
          What&apos;s next
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute top-6 left-0 right-0 h-px bg-white/10 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Node */}
                <div
                  className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center mb-4 ${
                    milestone.status === "done"
                      ? "bg-[#00FF66]"
                      : milestone.status === "active"
                        ? "bg-[#0A0A0F] border-2 border-[#00FF66]"
                        : "bg-[#0A0A0F] border-2 border-[#6B7280]"
                  }`}
                >
                  {milestone.status === "done" && (
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0F]" />
                  )}
                  {milestone.status === "active" && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF66] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF66]"></span>
                    </span>
                  )}
                </div>

                {/* Date */}
                <p className="text-xs font-mono text-[#6B7280] mb-2">
                  {milestone.date}
                </p>

                {/* Title */}
                <p
                  className={`text-sm font-medium ${
                    milestone.status === "future"
                      ? "text-[#6B7280]"
                      : "text-white"
                  }`}
                >
                  {milestone.title}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Related Products Section — cross-product funnel (sub-brand accents)
function RelatedProductsSection() {
  const products = [
    {
      icon: Building2,
      emoji: "🏢",
      name: "Team Vault",
      tagline: "Multi-owner treasury for DAOs and crypto businesses.",
      cta: "Join Waitlist",
      href: "/team",
      accent: "text-slate-300",
      ring: "hover:ring-slate-400/30",
      glow: "drop-shadow(0 0 8px rgba(148,163,184,0.4))",
    },
    {
      icon: Workflow,
      emoji: "🔀",
      name: "DEX Aggregator",
      tagline: "Best price across every Aleo DEX, privately routed.",
      cta: "Notify Me",
      href: "/aggregator",
      accent: "text-violet-300",
      ring: "hover:ring-violet-400/30",
      glow: "drop-shadow(0 0 8px rgba(167,139,250,0.4))",
    },
    {
      icon: TrendingUp,
      emoji: "💰",
      name: "Yield Aggregator",
      tagline: "Auto-compound your stablecoin yields while you sleep.",
      cta: "Notify Me",
      href: "/yield",
      accent: "text-amber-300",
      ring: "hover:ring-amber-400/30",
      glow: "drop-shadow(0 0 8px rgba(251,191,36,0.4))",
    },
  ];

  return (
    <section className="py-32 px-4 bg-[#0A0A0F]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-4"
        >
          Looking for more?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-base text-[#A0A0B0] text-center mb-16"
        >
          Personal Vault is the first of four privacy-first products on ZKVault.
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((p) => {
            const Icon = p.icon;
            return (
              <Link key={p.name} href={p.href}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`h-full bg-[#13131A] border border-white/5 rounded-2xl p-8 transition-all duration-200 hover:-translate-y-1 ring-1 ring-transparent ${p.ring}`}
                >
                  <Icon
                    className={`w-8 h-8 ${p.accent}`}
                    style={{ filter: p.glow }}
                  />
                  <h3 className="text-xl font-bold text-white mt-4">
                    {p.emoji} {p.name}
                  </h3>
                  <p className="text-sm text-[#A0A0B0] mt-2">{p.tagline}</p>
                  <span
                    className={`inline-flex items-center gap-1 text-sm ${p.accent} mt-6`}
                  >
                    {p.cta} <ArrowRight className="w-4 h-4" />
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// CTA Footer Section
function CTAFooterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thanks! We'll be in touch when mainnet launches.");
      setEmail("");
    }
  };

  return (
    <section className="py-32 px-4 bg-[#0A0A0F]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mb-10 text-balance"
        >
          Be the first to use a private programmable vault on Aleo.
        </motion.h2>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full sm:w-80 px-6 py-3 rounded-full bg-[#13131A] border border-white/10 text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#00FF66] transition-colors"
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-white text-black font-semibold text-base glow-ring-hover transition-all"
          >
            Join Waitlist
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-6 text-sm text-[#6B7280] mb-16"
        >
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
          <span className="text-[#6B7280]/50 cursor-not-allowed">
            Docs (coming soon)
          </span>
        </motion.div>

        {/* Footer line */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="ZK-Vault Logo"
                width={24}
                height={24}
                className="rounded"
              />
              <span className="text-white font-semibold">ZK-Vault</span>
            </div>
            <p className="text-xs text-[#6B7280]">
              © 2026 ZK-Vault. MIT licensed. Built with care on Aleo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Main Page Component
export default function ZKVaultLandingPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      <Navigation />
      <HeroSection />
      <WhySection />
      <TransferMatrixSection />
      <OnChainProofSection />
      <RoadmapSection />
      <RelatedProductsSection />
      <CTAFooterSection />
    </main>
  );
}
