"use client";

import { motion } from "framer-motion";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";
import {
  Zap,
  Users,
  Clock,
  Copy,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Ban,
  RotateCcw,
  Info,
  X,
  TrendingUp,
  Coins,
  Pause,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { config, truncateAddress } from "@/lib/config";

// ===== MOCK DATA (SNAPSHOT OF V2.1 TESTNET CONTRACT STATE) =====

const vaultData = {
  address: "aleo10qdsj7zserwkkpytx50l3xhdrnjretr00nj5urydmn90755suq8qh7glqm",
  balance: 300000000n, // 300 TUSD26 in raw u128 (6 decimals)
  tokenSymbol: "TUSD26",
  tokenDecimals: 6,
  dailyLimitUsd: 100000000n, // $100 in 6 decimals
  dailyUsedUsd: 0n, // not yet used today
};

const guardians = [
  {
    name: "Guardian 1",
    address: "aleo1zvw6k0etunuj9apaf6nlffxl29ts8p0a4awrj5dccsw5jqznmvxqg03m3n",
  },
  {
    name: "Guardian 2",
    address: "aleo143t9w9n2vx8x7d95pn5npgvcttx3yd7q94w56yzajgef7wnddc9qh4yh7z",
  },
  {
    name: "Guardian 3",
    address: "aleo12333cfh32xnsznr95kgs3lskw9424wzkargelzpk7x6jycdt5u8sxc8wuy",
  },
];

const g2 = "aleo143t9w9n2vx8x7d95pn5npgvcttx3yd7q94w56yzajgef7wnddc9qh4yh7z";
const g3 = "aleo12333cfh32xnsznr95kgs3lskw9424wzkargelzpk7x6jycdt5u8sxc8wuy";

type TransferStatus = "success" | "pending" | "cancelled" | "revoked" | "rejected";

interface Transfer {
  amount: string;
  token: string;
  recipient: string;
  recipientLabel: string;
  type: "Fast Path" | "Path A" | "Path B";
  timeAgo: string;
  status: TransferStatus;
  statusText: string;
}

const transfers: Transfer[] = [
  {
    amount: "-200",
    token: "TUSD26",
    recipient: g3,
    recipientLabel: "g3",
    type: "Path A",
    timeAgo: "5 hours ago",
    status: "success",
    statusText: "Executed",
  },
  {
    amount: "-100",
    token: "TUSD26",
    recipient: g3,
    recipientLabel: "g3",
    type: "Path B",
    timeAgo: "6 hours ago",
    status: "pending",
    statusText: "Timelock active · executable in ~22h",
  },
  {
    amount: "-50",
    token: "TUSD26",
    recipient: g3,
    recipientLabel: "g3",
    type: "Path B",
    timeAgo: "6 hours ago",
    status: "cancelled",
    statusText: "Cancelled by guardians (2/3)",
  },
  {
    amount: "-30",
    token: "TUSD26",
    recipient: g3,
    recipientLabel: "g3",
    type: "Path A",
    timeAgo: "6 hours ago",
    status: "cancelled",
    statusText: "Cancelled by proposer",
  },
  {
    amount: "-20",
    token: "TUSD26",
    recipient: g3,
    recipientLabel: "g3",
    type: "Path A",
    timeAgo: "6 hours ago",
    status: "revoked",
    statusText: "Approval revoked · 0/2",
  },
  {
    amount: "-200",
    token: "TUSD26",
    recipient: g2,
    recipientLabel: "g2",
    type: "Path A",
    timeAgo: "6 hours ago",
    status: "rejected",
    statusText: "Rejected · hash mismatch (T13)",
  },
  {
    amount: "-200",
    token: "USDC",
    recipient: g3,
    recipientLabel: "g3",
    type: "Path A",
    timeAgo: "1 day ago",
    status: "rejected",
    statusText: "Rejected · empty vault (T5, isolated test)",
  },
];

// ===== ANIMATION VARIANTS =====

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

// ===== UTILITIES =====

function formatBalance(balance: bigint, decimals: number): string {
  const divisor = BigInt(10 ** decimals);
  const whole = balance / divisor;
  return whole.toString();
}

function formatUsd(amount: bigint, decimals: number): string {
  const divisor = BigInt(10 ** decimals);
  const whole = amount / divisor;
  return `$${whole.toString()}`;
}

function copyToClipboard(text: string, label: string) {
  navigator.clipboard.writeText(text);
  toast.success(`${label} copied to clipboard`);
}

function showComingSoon() {
  toast.info("Coming in v2 — for now operate via leo CLI. Docs: github.com/rogerhahaha/zkvault_personal_v2_1");
}

function getStatusIcon(status: TransferStatus) {
  switch (status) {
    case "success":
      return <CheckCircle2 className="w-4 h-4 text-[#10B981]" aria-label="Success" />;
    case "pending":
      return <Clock className="w-4 h-4 text-amber-400" aria-label="Pending" />;
    case "cancelled":
      return <Ban className="w-4 h-4 text-[#6B7280]" aria-label="Cancelled" />;
    case "revoked":
      return <RotateCcw className="w-4 h-4 text-[#6B7280]" aria-label="Revoked" />;
    case "rejected":
      return <XCircle className="w-4 h-4 text-red-400" aria-label="Rejected" />;
    default:
      return null;
  }
}

function getAmountColor(status: TransferStatus): string {
  if (status === "success") return "text-[#10B981]";
  return "text-[#6B7280]";
}

function getStatusColor(status: TransferStatus): string {
  switch (status) {
    case "success":
      return "text-[#10B981]";
    case "pending":
      return "text-amber-400";
    case "rejected":
      return "text-red-400";
    default:
      return "text-[#6B7280]";
  }
}

// Generate a simple color from address for avatar
function getAvatarColor(address: string): string {
  const colors = [
    "from-[#00FF66] to-[#10B981]",
    "from-[#10B981] to-[#059669]",
    "from-[#059669] to-[#047857]",
  ];
  const hash = address.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[hash % colors.length];
}

// ===== NAVIGATION COMPONENT =====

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

          {/* Right: Nav Links + CTA */}
          <div className="flex items-center gap-6">
            <a
              href={config.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white hover:text-[#00FF66] transition-colors hidden sm:block"
            >
              Docs
            </a>
            <a
              href={config.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white hover:text-[#00FF66] transition-colors hidden sm:block"
            >
              GitHub
            </a>
            <Link
              href="/personal"
              className="px-5 py-2 rounded-full bg-white text-black font-semibold text-sm glow-ring-hover transition-all"
            >
              Personal <ArrowRight className="inline w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

// ===== DISCLOSURE BANNER =====

function DisclosureBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 flex items-start gap-3"
    >
      <Info className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" aria-label="Information" />
      <p className="text-xs text-amber-200 flex-1">
        This is a snapshot of vault state on Aleo testnet (block ~16,756,440). Operations are
        currently read-only — coming in v2: wallet connection via Leo Wallet, real-time data,
        signed transactions.
      </p>
      <button
        className="text-amber-400 hover:text-amber-200 transition-colors"
        aria-label="Dismiss banner"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

// ===== CARD 1: VAULT OVERVIEW =====

function VaultOverviewCard() {
  const balanceFormatted = formatBalance(vaultData.balance, vaultData.tokenDecimals);
  const dailyLimit = formatUsd(vaultData.dailyLimitUsd, vaultData.tokenDecimals);
  const dailyUsed = formatUsd(vaultData.dailyUsedUsd, vaultData.tokenDecimals);
  const progressPercent =
    Number(vaultData.dailyUsedUsd) / Number(vaultData.dailyLimitUsd) * 100;

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={fadeInUp}
      className="bg-[#13131A] border border-white/5 rounded-2xl p-8"
    >
      {/* Eyebrow */}
      <div className="flex items-center gap-2 mb-4">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF66] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF66]"></span>
        </span>
        <span className="text-xs text-[#6B7280] uppercase tracking-wider">
          VAULT ACTIVE · TESTNET
        </span>
      </div>

      {/* Headline */}
      <h1 className="text-2xl font-bold text-white mb-4">Your Vault</h1>

      {/* Vault Address */}
      <div className="mb-6">
        <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Vault Address</p>
        <div className="flex items-center gap-2">
          <code
            className="font-mono text-sm text-white"
            title={vaultData.address}
          >
            {truncateAddress(vaultData.address, 14, 4)}
          </code>
          <button
            onClick={() => copyToClipboard(vaultData.address, "Vault address")}
            className="p-1 text-[#6B7280] hover:text-[#00FF66] transition-colors"
            aria-label="Copy vault address"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Big Balance */}
      <div className="text-center mt-6 mb-8">
        <p className="text-6xl font-bold text-white">${balanceFormatted}.00</p>
        <p className="text-[#6B7280] mt-2">
          {balanceFormatted} {vaultData.tokenSymbol} in vault
        </p>
        <p className="text-xs text-[#6B7280] mt-1">
          Single-token denomination · USD-pegged stablecoin
        </p>
      </div>

      {/* Daily Limit Progress */}
      <div>
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-[#6B7280]">Daily Spend Limit</span>
          <span className="text-white font-bold">
            {dailyUsed} / {dailyLimit}
          </span>
        </div>
        <div className="h-2 rounded-full bg-[#0A0A0F] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#10B981] to-[#00FF66]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-xs text-[#6B7280] mt-2">
          Resets after ~1 day on chain. Multisig path bypasses limit.
        </p>
      </div>
    </motion.div>
  );
}

// ===== CARD 2: TRANSFER PATHS =====

function TransferPathsCard() {
  const paths = [
    {
      icon: Zap,
      name: "Fast Path",
      tagline: "Owner single sig · within daily limit",
      stats: "Used today: $0 / $100",
      buttonText: "Send →",
      buttonPrimary: true,
      detail: "TUSD26 in allowlist (USDC/USDT pending governance)",
    },
    {
      icon: Users,
      name: "Path A: Multisig",
      tagline: "2/3 guardian approve · immediate",
      stats: "Active proposals: 1",
      buttonText: "Propose →",
      buttonPrimary: false,
      detail: "Any ARC-21 token · commitment hash protected",
    },
    {
      icon: Clock,
      name: "Path B: Timelock",
      tagline: "2/3 guardian veto · 72h delay",
      stats: "Active: 1 pending",
      buttonText: "Propose →",
      buttonPrimary: false,
      detail: "Maximum protection · cancelable by guardians",
    },
  ];

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={fadeInUp}
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      {paths.map((path) => (
        <div
          key={path.name}
          className="bg-[#13131A] border border-white/5 rounded-2xl p-6 transition-all hover:border-[#00FF66]/30"
        >
          {/* Icon */}
          <div className="w-12 h-12 rounded-full bg-[#00FF66]/10 flex items-center justify-center mb-4">
            <path.icon className="w-6 h-6 text-[#00FF66] neon-glow-soft" aria-hidden="true" />
          </div>

          {/* Name & Tagline */}
          <h3 className="text-lg font-bold text-white">{path.name}</h3>
          <p className="text-xs text-[#6B7280] mt-1">{path.tagline}</p>

          {/* Stats */}
          <p className="text-xs text-[#6B7280] mt-4">{path.stats}</p>

          {/* Button */}
          <button
            onClick={showComingSoon}
            className={`w-full mt-4 py-2.5 rounded-full font-semibold text-sm transition-all ${
              path.buttonPrimary
                ? "bg-white text-black glow-ring-hover"
                : "bg-transparent border border-white/30 text-white hover:bg-white/5"
            }`}
          >
            {path.buttonText}
          </button>

          {/* Detail */}
          <p className="text-xs text-[#6B7280] mt-3 text-center">{path.detail}</p>
        </div>
      ))}
    </motion.div>
  );
}

// ===== CARD 3: RECENT ACTIVITY =====

function RecentActivityCard() {
  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={fadeInUp}
      className="bg-[#13131A] border border-white/5 rounded-2xl p-8"
    >
      <div className="mb-6">
        <h2 className="text-lg font-bold text-white">Recent Activity</h2>
        <p className="text-xs text-[#6B7280]">Last 7 transfers on this vault</p>
      </div>

      {/* Table */}
      <div className="space-y-3">
        {transfers.map((transfer, index) => (
          <div
            key={index}
            className="flex flex-wrap items-center gap-3 py-3 border-b border-white/5 last:border-b-0"
          >
            {/* Status Icon */}
            <div className="flex-shrink-0">{getStatusIcon(transfer.status)}</div>

            {/* Amount */}
            <span className={`font-mono text-sm ${getAmountColor(transfer.status)}`}>
              {transfer.amount} {transfer.token}
            </span>

            {/* Recipient */}
            <a
              href={`https://explorer.provable.com/account/${transfer.recipient}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[#6B7280] hover:text-[#00FF66] transition-colors"
            >
              → {truncateAddress(transfer.recipient, 8, 5)}
            </a>

            {/* Type Chip */}
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#A0A0B0]">
              {transfer.type}
            </span>

            {/* Time */}
            <span className="text-xs text-[#6B7280]">{transfer.timeAgo}</span>

            {/* Status Text */}
            <span className={`text-xs ml-auto ${getStatusColor(transfer.status)}`}>
              {transfer.statusText}
            </span>
          </div>
        ))}
      </div>

      {/* View All Link */}
      <a
        href="https://explorer.provable.com/program/zkvault_personal_v2_1.aleo"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs text-[#10B981] hover:text-[#00FF66] transition-colors mt-6"
      >
        View all on Aleo Explorer <ExternalLink className="w-3 h-3" />
      </a>
    </motion.div>
  );
}

// ===== CARD 4: GUARDIANS =====

function GuardiansCard() {
  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={fadeInUp}
      className="bg-[#13131A] border border-white/5 rounded-2xl p-8"
    >
      {/* Title Row */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-white">Guardians</h2>
        <span className="text-xs px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981]">
          ●●● 3/3 active
        </span>
      </div>

      {/* Guardian Rows */}
      <div className="space-y-4">
        {guardians.map((guardian, index) => (
          <div key={index} className="flex items-center gap-4">
            {/* Avatar */}
            <div
              className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor(guardian.address)} flex items-center justify-center text-[#0A0A0F] font-mono text-xs font-bold`}
            >
              {guardian.address.slice(4, 6).toUpperCase()}
            </div>

            {/* Name & Address */}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white">{guardian.name}</p>
              <p className="font-mono text-xs text-[#6B7280] truncate">
                {truncateAddress(guardian.address, 10, 3)}
              </p>
            </div>

            {/* Status Dot */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-50"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
            </span>

            {/* View Link */}
            <a
              href={`https://explorer.provable.com/account/${guardian.address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#6B7280] hover:text-[#00FF66] transition-colors"
            >
              view
            </a>
          </div>
        ))}
      </div>

      {/* Recovery Notice */}
      <div className="flex items-center gap-2 mt-6 pt-4 border-t border-white/5">
        <AlertCircle className="w-3.5 h-3.5 text-amber-400" aria-label="Alert" />
        <p className="text-xs text-[#6B7280]">
          Active recovery proposal: 1 (timelock executable in ~22h)
        </p>
      </div>

      {/* Manage Button */}
      <button
        disabled
        className="w-full mt-4 py-2.5 rounded-full bg-transparent border border-white/30 text-white/50 font-semibold text-sm cursor-not-allowed opacity-50"
      >
        Manage Guardians →
      </button>
    </motion.div>
  );
}

// ===== CARD 5: GOVERNANCE STATUS =====

function GovernanceStatusCard() {
  const governanceItems = [
    {
      icon: TrendingUp,
      label: "Raise Limit",
      status: "Pending timelock",
      detail: "$100 → $200 · ~22h",
      color: "text-amber-400",
    },
    {
      icon: Coins,
      label: "Add Stablecoin",
      status: "Pending timelock",
      detail: "TUSD26 · ~20h",
      color: "text-amber-400",
    },
    {
      icon: RotateCcw,
      label: "Recovery",
      status: "Pending timelock",
      detail: "New owner · ~22h",
      color: "text-amber-400",
    },
    {
      icon: Pause,
      label: "Emergency Pause",
      status: "Inactive",
      detail: "Vault operational",
      color: "text-[#10B981]",
    },
  ];

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={fadeInUp}
      className="bg-[#13131A] border border-white/5 rounded-2xl p-6"
    >
      <h2 className="text-base font-semibold text-white mb-4">Active Governance</h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {governanceItems.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="flex items-center gap-2">
              <item.icon className={`w-4 h-4 ${item.color}`} aria-hidden="true" />
              <span className="text-xs text-[#6B7280]">{item.label}</span>
            </div>
            <p className="text-sm text-white">{item.status}</p>
            <p className="text-xs text-[#6B7280]">{item.detail}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ===== MAIN PAGE =====

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-24">
        <div className="flex flex-col gap-6">
          {/* Disclosure Banner */}
          <DisclosureBanner />

          {/* Card 1: Vault Overview */}
          <VaultOverviewCard />

          {/* Card 2: Transfer Paths */}
          <TransferPathsCard />

          {/* Card 3: Recent Activity */}
          <RecentActivityCard />

          {/* Card 4: Guardians */}
          <GuardiansCard />

          {/* Card 5: Governance Status */}
          <GovernanceStatusCard />
        </div>
      </div>
    </main>
  );
}
