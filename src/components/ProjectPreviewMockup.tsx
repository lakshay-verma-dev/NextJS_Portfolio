"use client";

import React from "react";
import Image from "next/image";
import {
  Trophy,
  ShoppingBag,
  Home,
  Calendar,
  Droplets,
  ShieldCheck,
  Check,
  Languages,
  TrendingUp,
  Bot,
  CreditCard,
  ScanFace,
  Activity,
  Zap,
  Coins,
  Gem,
  ArrowLeftRight,
  Layers,
} from "lucide-react";

export type MockupSize =
  | "full"
  | "featured"
  | "medium"
  | "tall"
  | "compact"
  | "wide";

interface MockupProps {
  slug: string;
  title: string;
  size?: MockupSize;
  thumbnail?: string;
}

interface MockupShellProps {
  icon: React.ReactNode;
  headerTitle: string;
  badgeText: string;
  footerLeft: string;
  footerRight: string;
  heightClass: string;
  children: React.ReactNode;
}

function MockupShell({
  icon,
  headerTitle,
  badgeText,
  footerLeft,
  footerRight,
  heightClass,
  children,
}: MockupShellProps) {
  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-forest-border/60 bg-[#111510] p-3.5 sm:p-4 ${heightClass}`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-forest-border/50 pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-forest-elevated text-sage-primary">
            {icon}
          </span>
          <span className="truncate font-mono text-[11px] font-semibold text-content-primary">
            {headerTitle}
          </span>
        </div>
        <span className="shrink-0 rounded-full border border-forest-border bg-forest-subtle px-2 py-0.5 font-mono text-[10px] text-sage-primary">
          {badgeText}
        </span>
      </div>

      {/* Main Content */}
      <div className="my-2.5 flex-1 flex flex-col justify-center">{children}</div>

      {/* Footer Strip */}
      <div className="flex items-center justify-between gap-2 rounded-lg bg-forest-card/70 px-2.5 py-1.5 font-mono text-[10px] text-content-secondary">
        <span className="truncate">{footerLeft}</span>
        <span className="shrink-0 text-sage-primary">{footerRight}</span>
      </div>
    </div>
  );
}

export function ProjectPreviewMockup({
  slug,
  title,
  size = "full",
  thumbnail,
}: MockupProps) {
  if (thumbnail) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-forest-border/60 bg-[#111510] ${
          size === "full"
            ? "h-56 sm:h-72"
            : size === "featured"
              ? "h-52 sm:h-64 lg:h-72"
              : size === "tall"
                ? "h-48 sm:h-56"
                : size === "wide"
                  ? "h-40 lg:h-full lg:min-h-[200px]"
                  : "h-28 sm:h-32"
        }`}
      >
        <Image
          src={thumbnail}
          alt={`${title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const isCompact = size === "compact" || size === "medium";
  const isTall = size === "tall";
  const isWide = size === "wide";

  const heightClass =
    size === "full"
      ? "min-h-[14.5rem] sm:min-h-[16rem]"
      : size === "featured"
        ? "min-h-[13.5rem] sm:min-h-[16rem]"
        : isTall
          ? "min-h-[13rem] sm:min-h-[14.5rem]"
          : isWide
            ? "min-h-[10.5rem] lg:h-full lg:min-h-[12.5rem]"
            : "min-h-[7.25rem] sm:min-h-[8rem]";

  switch (slug) {
    case "goldcash":
      return (
        <MockupShell
          icon={<Coins className="h-3.5 w-3.5" />}
          headerTitle="GoldCash — Jewellery & Digital Gold"
          badgeText="goldcash.io"
          footerLeft="Next.js • React.js • Context API • REST APIs"
          footerRight="Live Platform"
          heightClass={heightClass}
        >
          {isCompact ? (
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2.5">
                <div className="font-mono text-[10px] text-sage-primary">
                  Jewellery Storefront
                </div>
                <div className="mt-1 text-xs font-semibold text-content-primary">
                  Explore &amp; Purchase
                </div>
              </div>
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2.5">
                <div className="font-mono text-[10px] text-sage-primary">
                  Digital Gold
                </div>
                <div className="mt-1 text-xs font-semibold text-content-primary">
                  Buy &amp; Sell Flows
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
              {/* Jewellery E-Commerce Card */}
              <div className="sm:col-span-6 rounded-lg border border-forest-border/80 bg-forest-card p-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-sage-primary">
                  <span>Jewellery Store</span>
                  <Gem className="h-3.5 w-3.5" />
                </div>
                <div className="mt-1.5 font-heading text-sm font-bold text-content-primary">
                  Curated Collections
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-content-secondary">
                  Responsive product exploration &amp; e-commerce checkout
                  flows.
                </p>
                <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] text-sage-secondary">
                  <Check className="h-3 w-3 text-sage-primary" />
                  <span>Reusable UI Components</span>
                </div>
              </div>

              {/* Digital Gold & Services Card */}
              <div className="sm:col-span-6 flex flex-col justify-between gap-2 rounded-lg border border-forest-border/80 bg-forest-card p-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-sage-primary">
                  <span>Digital Gold &amp; Services</span>
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-md border border-forest-border/60 bg-forest-subtle px-2.5 py-1.5">
                    <div className="font-mono text-[9px] text-content-muted">
                      Action
                    </div>
                    <div className="text-xs font-semibold text-content-primary">
                      Buy Gold
                    </div>
                  </div>
                  <div className="rounded-md border border-forest-border/60 bg-forest-subtle px-2.5 py-1.5">
                    <div className="font-mono text-[9px] text-content-muted">
                      Action
                    </div>
                    <div className="text-xs font-semibold text-content-primary">
                      Sell Gold
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-content-secondary">
                  <Layers className="h-3 w-3 text-sage-primary" />
                  <span>Context API + Multi-API Integration</span>
                </div>
              </div>
            </div>
          )}
        </MockupShell>
      );

    case "taekwondo-super-league":
      return (
        <MockupShell
          icon={<Trophy className="h-3.5 w-3.5" />}
          headerTitle="TSL Sports League Operations"
          badgeText="tslind.com"
          footerLeft="Face Check → Cashfree Aadhaar → Cashfree Pay"
          footerRight="Active"
          heightClass={heightClass}
        >
          {isCompact ? (
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2">
                <div className="flex items-center justify-between font-mono text-[9px] text-sage-primary">
                  <span>Photo</span>
                  <ScanFace className="h-3 w-3" />
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  Face Check
                </div>
              </div>
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2">
                <div className="flex items-center justify-between font-mono text-[9px] text-sage-primary">
                  <span>KYC</span>
                  <ShieldCheck className="h-3 w-3" />
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  Aadhaar
                </div>
              </div>
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2">
                <div className="flex items-center justify-between font-mono text-[9px] text-sage-primary">
                  <span>Checkout</span>
                  <CreditCard className="h-3 w-3" />
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  Cashfree
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2.5 sm:p-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-sage-primary">
                  <span>Face Detection</span>
                  <ScanFace className="h-3 w-3 text-sage-primary" />
                </div>
                <div className="mt-1 font-heading text-xs sm:text-sm font-bold text-content-primary">
                  Photo Verification
                </div>
                <div className="mt-1 flex items-center gap-1 text-[10px] text-sage-secondary">
                  <Check className="h-2.5 w-2.5" />
                  <span>Quality &amp; Suitability</span>
                </div>
              </div>

              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2.5 sm:p-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-sage-primary">
                  <span>Identity KYC</span>
                  <ShieldCheck className="h-3 w-3 text-sage-primary" />
                </div>
                <div className="mt-1 font-heading text-xs sm:text-sm font-bold text-content-primary">
                  Cashfree Aadhaar
                </div>
                <div className="mt-1 text-[10px] text-sage-secondary">
                  Verified Identity Workflow
                </div>
              </div>

              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2.5 sm:p-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-sage-primary">
                  <span>Payment Gateway</span>
                  <CreditCard className="h-3 w-3 text-sage-primary" />
                </div>
                <div className="mt-1 font-heading text-xs sm:text-sm font-bold text-content-primary">
                  Cashfree Gateway
                </div>
                <div className="mt-1 text-[10px] text-sage-secondary">
                  Registration Checkout
                </div>
              </div>
            </div>
          )}
        </MockupShell>
      );

    case "trading-analytics-platform":
      return (
        <MockupShell
          icon={<TrendingUp className="h-3.5 w-3.5" />}
          headerTitle="Options Trading & Analytics"
          badgeText="Live Tick Feed"
          footerLeft="FastAPI • React & Redux • DuckDB & PostgreSQL"
          footerRight="AWS EC2"
          heightClass={heightClass}
        >
          {isCompact ? (
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-7 rounded-lg border border-forest-border/80 bg-forest-card p-2.5">
                <div className="flex items-center justify-between font-mono text-[9px] text-sage-primary">
                  <span>Dhan API</span>
                  <Activity className="h-3 w-3" />
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  Real-Time LTP Tracking
                </div>
              </div>
              <div className="col-span-5 rounded-lg border border-forest-border/80 bg-forest-card p-2.5">
                <div className="flex items-center justify-between font-mono text-[9px] text-sage-primary">
                  <span>Telegram</span>
                  <Bot className="h-3 w-3" />
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  SL / Target Alerts
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-7 rounded-lg border border-forest-border/80 bg-forest-card p-3">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-forest-subtle px-2 py-0.5 font-mono text-[10px] text-sage-primary">
                    Dhan API Live Feed
                  </span>
                  <span className="font-mono text-xs font-bold text-sage-primary">
                    NIFTY Options
                  </span>
                </div>
                <div className="mt-2 text-xs sm:text-sm font-bold text-content-primary">
                  Real-Time LTP Tracking &amp; Execution
                </div>
                <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-content-muted">
                  <span>Stop-Loss: Set</span>
                  <span className="text-sage-secondary">Target: Dynamic</span>
                </div>
              </div>

              <div className="col-span-5 flex flex-col justify-between rounded-lg border border-forest-border/80 bg-forest-card p-3">
                <div className="flex items-center justify-between font-mono text-[10px] text-content-muted">
                  <span>Telegram Bot API</span>
                  <Bot className="h-3 w-3 text-sage-primary" />
                </div>
                <div className="space-y-1 text-[10px] font-mono text-sage-secondary">
                  <div className="flex items-center gap-1">
                    <Zap className="h-2.5 w-2.5 text-sage-primary" />
                    <span>Instant Trade Alert</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="h-2.5 w-2.5 text-sage-primary" />
                    <span>Stop-Loss Update</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="h-2.5 w-2.5 text-sage-primary" />
                    <span>Target Hit Broadcast</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </MockupShell>
      );

    case "kenzari":
      return (
        <MockupShell
          icon={<ShoppingBag className="h-3.5 w-3.5" />}
          headerTitle="Kenzari Fine Jewellery"
          badgeText="UK Storefront"
          footerLeft="Next.js • Node.js • Stripe"
          footerRight="Multi-Role"
          heightClass={heightClass}
        >
          {isTall ? (
            <div className="flex flex-col gap-2.5">
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-3">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-forest-subtle px-2 py-0.5 font-mono text-[10px] text-sage-primary">
                    18K Yellow Gold
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-content-primary">
                    Stripe Checkout
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-content-primary">
                  Solitaire Diamond Ring
                </div>
                <p className="mt-1 text-[11px] text-content-secondary">
                  Filter by category, carat, gemstone &amp; metal.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-forest-border/80 bg-forest-card p-2.5 font-mono text-[10px] text-sage-secondary">
                <div className="flex items-center gap-1">
                  <Check className="h-3 w-3 shrink-0 text-sage-primary" />
                  <span className="truncate">Admin</span>
                </div>
                <div className="flex items-center gap-1">
                  <Check className="h-3 w-3 shrink-0 text-sage-primary" />
                  <span className="truncate">Retailer</span>
                </div>
                <div className="flex items-center gap-1">
                  <Check className="h-3 w-3 shrink-0 text-sage-primary" />
                  <span className="truncate">Affiliate</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-7 rounded-lg border border-forest-border/80 bg-forest-card p-3.5">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-forest-subtle px-2 py-0.5 font-mono text-[10px] text-sage-primary">
                    18K Yellow Gold
                  </span>
                  <span className="font-mono text-xs font-bold text-content-primary">
                    Stripe Checkout
                  </span>
                </div>
                <div className="mt-2 text-sm font-bold text-content-primary">
                  Solitaire Diamond Ring
                </div>
                <p className="mt-1 text-[11px] text-content-secondary line-clamp-2">
                  Multi-attribute catalog filtering: Category, Carat, Metal &amp;
                  Clarity.
                </p>
              </div>

              <div className="col-span-5 flex flex-col justify-between rounded-lg border border-forest-border/80 bg-forest-card p-3">
                <div className="font-mono text-[10px] text-content-muted">
                  Role Dashboard
                </div>
                <div className="space-y-1 text-[11px] font-mono text-sage-secondary">
                  <div className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 text-sage-primary" />
                    <span>Super Admin</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 text-sage-primary" />
                    <span>Wholesale Retailer</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 text-sage-primary" />
                    <span>Affiliate Network</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </MockupShell>
      );

    case "skor":
      return (
        <MockupShell
          icon={<Home className="h-3.5 w-3.5" />}
          headerTitle="Skor Rental Transparency"
          badgeText="ES / EN"
          footerLeft="Bilingual Onboarding & Portals"
          footerRight="Production"
          heightClass={heightClass}
        >
          {isCompact ? (
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2">
                <div className="flex items-center justify-between font-mono text-[9px] text-sage-primary">
                  <span>Tenant</span>
                  <Languages className="h-2.5 w-2.5" />
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  Trust Score Portal
                </div>
              </div>
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2">
                <div className="font-mono text-[9px] text-sage-secondary">
                  Landlord
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  Lease Dashboard
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-sage-primary">
                  <span>Tenant Portal</span>
                  <span>Verified</span>
                </div>
                <div className="mt-2 text-sm font-bold text-content-primary">
                  Rental History &amp; Trust Score
                </div>
                <div className="mt-2 text-[11px] text-content-secondary">
                  Guided onboarding &amp; document verification walkthroughs.
                </div>
              </div>

              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-sage-secondary">
                  <span>Landlord Portal</span>
                  <span>Real-Time</span>
                </div>
                <div className="mt-2 text-sm font-bold text-content-primary">
                  Lease Management &amp; Screening
                </div>
                <div className="mt-2 text-[11px] text-content-secondary">
                  Transparent applicant scoring and agreement flows.
                </div>
              </div>
            </div>
          )}
        </MockupShell>
      );

    case "equicare":
      return (
        <MockupShell
          icon={<Calendar className="h-3.5 w-3.5" />}
          headerTitle="EquiCare Stable Ops"
          badgeText="equicare.com.au"
          footerLeft="Next.js • TypeScript • Custom Calendar"
          footerRight="Production"
          heightClass={heightClass}
        >
          {isCompact ? (
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2">
                <div className="font-mono text-[9px] text-sage-primary">
                  Feed Tracking
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  AM / PM Schedules
                </div>
              </div>
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2">
                <div className="font-mono text-[9px] text-sage-primary">
                  Calendar
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  Vet &amp; Farrier Events
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-5 rounded-lg border border-forest-border/80 bg-forest-card p-3">
                <div className="text-[10px] font-mono text-sage-primary">
                  Horse Profile
                </div>
                <div className="mt-1 text-sm font-bold text-content-primary">
                  Thoroughbred Gelding
                </div>
                <div className="mt-2 text-[11px] font-mono text-content-secondary">
                  Feed: Lucerne + Grain
                  <br />
                  AM: 7:00 • PM: 18:30
                </div>
              </div>

              <div className="col-span-7 rounded-lg border border-forest-border/80 bg-forest-card p-3">
                <div className="text-[10px] font-mono text-sage-primary">
                  Custom Manual Calendar Structure
                </div>
                <div className="mt-1.5 space-y-1 text-[11px] font-mono text-content-secondary">
                  <div className="flex items-center justify-between rounded bg-forest-subtle/80 px-2 py-1">
                    <span>Veterinary Checkup</span>
                    <span className="text-sage-primary">Scheduled</span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-forest-subtle/80 px-2 py-1">
                    <span>Farrier Shoeing</span>
                    <span className="text-sage-secondary">Completed</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </MockupShell>
      );

    case "liquid-of-life":
      return (
        <MockupShell
          icon={<Droplets className="h-3.5 w-3.5" />}
          headerTitle="Liquid of Life Storefront"
          badgeText="liquidoflife.net"
          footerLeft="Shopify Liquid • Custom Sections • Cart Drawer"
          footerRight="Live Store"
          heightClass={heightClass}
        >
          {isCompact ? (
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2">
                <div className="font-mono text-[9px] text-sage-primary">
                  Liquid Theme
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  Modular Sections
                </div>
              </div>
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2">
                <div className="font-mono text-[9px] text-sage-primary">
                  UAE Market
                </div>
                <div className="mt-1 text-[11px] font-semibold text-content-primary">
                  Dubai &amp; Abu Dhabi
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2.5 sm:p-3">
                <div className="text-[10px] font-mono text-sage-primary">
                  Liquid Architecture
                </div>
                <div className="mt-1 font-heading text-xs sm:text-sm font-bold text-content-primary">
                  Bespoke Theme
                </div>
                <div className="mt-1 text-[10px] text-content-muted">
                  Modular Dynamic Sections
                </div>
              </div>

              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2.5 sm:p-3">
                <div className="text-[10px] font-mono text-sage-primary">
                  Product Templates
                </div>
                <div className="mt-1 font-heading text-xs sm:text-sm font-bold text-content-primary">
                  Water Filtration
                </div>
                <div className="mt-1 text-[10px] text-content-muted">
                  Spec Tabs &amp; Filter Guide
                </div>
              </div>

              <div className="rounded-lg border border-forest-border/80 bg-forest-card p-2.5 sm:p-3">
                <div className="text-[10px] font-mono text-sage-primary">
                  Target Market
                </div>
                <div className="mt-1 font-heading text-xs sm:text-sm font-bold text-content-primary">
                  UAE Regional
                </div>
                <div className="mt-1 text-[10px] text-content-muted">
                  Dubai &amp; Abu Dhabi
                </div>
              </div>
            </div>
          )}
        </MockupShell>
      );

    default:
      return null;
  }
}

export default ProjectPreviewMockup;
