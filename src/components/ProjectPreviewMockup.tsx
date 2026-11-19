"use client";

import React from "react";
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
} from "lucide-react";

interface MockupProps {
  slug: string;
  title: string;
}

export function ProjectPreviewMockup({ slug }: MockupProps) {
  switch (slug) {
    case "taekwondo-super-league":
      return (
        <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-xl bg-[#151C16] p-4 sm:p-5 border border-forest-border/60">
          {/* Top Mockup Bar */}
          <div className="flex items-center justify-between border-b border-forest-border/50 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-elevated text-sage-primary">
                <Trophy className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold text-content-primary">
                TSL Sports League Operations
              </span>
            </div>
            <span className="rounded-full border border-forest-border bg-forest-subtle px-2.5 py-0.5 font-mono text-[10px] text-sage-primary">
              tslind.com
            </span>
          </div>

          {/* Interactive UI Mockup Elements: Verification & Payment Highlights */}
          <div className="mt-3.5 grid grid-cols-3 gap-2.5">
            {/* Feature 1: Face Detection */}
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
                <span>Quality & Suitability</span>
              </div>
            </div>

            {/* Feature 2: Cashfree Aadhaar Verification */}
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

            {/* Feature 3: Cashfree Payment Gateway */}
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

          <div className="mt-3.5 flex items-center justify-between rounded-lg bg-forest-card/60 px-3 py-2 text-xs font-mono text-content-secondary">
            <span>Workflow: Face Check → Cashfree Aadhaar → Cashfree Pay → Cloudinary</span>
            <span className="text-sage-primary">Active</span>
          </div>
        </div>
      );

    case "trading-analytics-platform":
      return (
        <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-xl bg-[#151C16] p-4 sm:p-5 border border-forest-border/60">
          {/* Top Mockup Bar */}
          <div className="flex items-center justify-between border-b border-forest-border/50 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-elevated text-sage-primary">
                <TrendingUp className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold text-content-primary">
                Options Trading & Analytics Engine
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-forest-border bg-forest-subtle px-2 py-0.5 font-mono text-[10px] text-sage-primary">
                <Activity className="h-2.5 w-2.5 status-pulse" />
                <span>Live Tick Feed</span>
              </span>
              <span className="rounded-full border border-forest-border bg-forest-subtle px-2 py-0.5 font-mono text-[10px] text-sage-secondary">
                AWS EC2
              </span>
            </div>
          </div>

          {/* Interactive Trading Features Mockup */}
          <div className="mt-3.5 grid grid-cols-12 gap-2.5">
            {/* Live Dhan API Option Chain Feed */}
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
                Real-Time LTP Tracking & Execution
              </div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-content-muted">
                <span>Stop-Loss: Set</span>
                <span className="text-sage-secondary">Target: Dynamic</span>
                <span className="text-sage-primary">Execution: Active</span>
              </div>
            </div>

            {/* Telegram Bot Automated Alerts */}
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

          <div className="mt-3.5 flex items-center justify-between rounded-lg bg-forest-card/60 px-3 py-1.5 text-xs font-mono text-content-secondary">
            <span>FastAPI • React & Redux • DuckDB & PostgreSQL • Role Dashboards</span>
            <span className="text-sage-primary">Production</span>
          </div>
        </div>
      );

    case "kenzari":
      return (
        <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-xl bg-[#151C16] p-4 sm:p-5 border border-forest-border/60">
          {/* Top Mockup Bar */}
          <div className="flex items-center justify-between border-b border-forest-border/50 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-elevated text-sage-primary">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold text-content-primary">
                Kenzari Fine Jewellery Commerce
              </span>
            </div>
            <span className="rounded-full border border-forest-border bg-forest-subtle px-2.5 py-0.5 font-mono text-[10px] text-sage-primary">
              UK Storefront
            </span>
          </div>

          {/* Jewellery Product and Portal Mockup */}
          <div className="mt-4 grid grid-cols-12 gap-3">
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
                Multi-attribute catalog filtering: Category, Carat, Metal & Clarity.
              </p>
            </div>

            <div className="col-span-5 flex flex-col justify-between rounded-lg border border-forest-border/80 bg-forest-card p-3">
              <div className="font-mono text-[10px] text-content-muted">Role Dashboard</div>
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

          <div className="mt-3 flex items-center justify-between rounded-lg bg-forest-card/60 px-3 py-1.5 text-xs font-mono text-content-secondary">
            <span>Next.js Frontend • Node.js Backend • Dynamic Filtering</span>
            <span className="text-sage-primary">Complete</span>
          </div>
        </div>
      );

    case "skor":
      return (
        <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-xl bg-[#151C16] p-4 sm:p-5 border border-forest-border/60">
          {/* Top Mockup Bar */}
          <div className="flex items-center justify-between border-b border-forest-border/50 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-elevated text-sage-primary">
                <Home className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold text-content-primary">
                Skor Rental Transparency
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-forest-border bg-forest-subtle px-2 py-0.5 font-mono text-[10px] text-sage-primary">
                <Languages className="h-3 w-3" />
                <span>ES / EN</span>
              </span>
              <span className="rounded-full border border-forest-border bg-forest-subtle px-2 py-0.5 font-mono text-[10px] text-sage-secondary">
                app.skortorent.com
              </span>
            </div>
          </div>

          {/* Dual Portal Mockup */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-forest-border/80 bg-forest-card p-3">
              <div className="flex items-center justify-between text-[10px] font-mono text-sage-primary">
                <span>Tenant Portal</span>
                <span>Verified</span>
              </div>
              <div className="mt-2 text-sm font-bold text-content-primary">
                Rental History & Trust Score
              </div>
              <div className="mt-2 text-[11px] text-content-secondary">
                Guided onboarding & document verification walkthroughs.
              </div>
            </div>

            <div className="rounded-lg border border-forest-border/80 bg-forest-card p-3">
              <div className="flex items-center justify-between text-[10px] font-mono text-sage-secondary">
                <span>Landlord Portal</span>
                <span>Real-Time</span>
              </div>
              <div className="mt-2 text-sm font-bold text-content-primary">
                Lease Management & Screening
              </div>
              <div className="mt-2 text-[11px] text-content-secondary">
                Transparent applicant scoring and agreement flows.
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-lg bg-forest-card/60 px-3 py-1.5 text-xs font-mono text-content-secondary">
            <span>Bilingual (Spanish & English) Onboarding Architecture</span>
            <span className="text-sage-primary">Production</span>
          </div>
        </div>
      );

    case "equicare":
      return (
        <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-xl bg-[#151C16] p-4 sm:p-5 border border-forest-border/60">
          {/* Top Mockup Bar */}
          <div className="flex items-center justify-between border-b border-forest-border/50 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-elevated text-sage-primary">
                <Calendar className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold text-content-primary">
                EquiCare Stable Management
              </span>
            </div>
            <span className="rounded-full border border-forest-border bg-forest-subtle px-2.5 py-0.5 font-mono text-[10px] text-sage-primary">
              app.equicare.com.au
            </span>
          </div>

          {/* Horse Management & Calendar Mockup */}
          <div className="mt-4 grid grid-cols-12 gap-3">
            <div className="col-span-5 rounded-lg border border-forest-border/80 bg-forest-card p-3">
              <div className="text-[10px] font-mono text-sage-primary">Horse Profile</div>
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
                <div className="rounded bg-forest-subtle/80 px-2 py-1 flex items-center justify-between">
                  <span>Veterinary Checkup</span>
                  <span className="text-sage-primary">Scheduled</span>
                </div>
                <div className="rounded bg-forest-subtle/80 px-2 py-1 flex items-center justify-between">
                  <span>Farrier Shoeing</span>
                  <span className="text-sage-secondary">Completed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-lg bg-forest-card/60 px-3 py-1.5 text-xs font-mono text-content-secondary">
            <span>Next.js • TypeScript • Custom Event Architecture</span>
            <span className="text-sage-primary">Production</span>
          </div>
        </div>
      );

    case "liquid-of-life":
      return (
        <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-xl bg-[#151C16] p-4 sm:p-5 border border-forest-border/60">
          {/* Top Mockup Bar */}
          <div className="flex items-center justify-between border-b border-forest-border/50 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-elevated text-sage-primary">
                <Droplets className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold text-content-primary">
                Liquid of Life Storefront
              </span>
            </div>
            <span className="rounded-full border border-forest-border bg-forest-subtle px-2.5 py-0.5 font-mono text-[10px] text-sage-primary">
              liquidoflife.net
            </span>
          </div>

          {/* Shopify Theme & Liquid Sections Mockup */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-forest-border/80 bg-forest-card p-3">
              <div className="text-[10px] font-mono text-sage-primary">Liquid Architecture</div>
              <div className="mt-1 font-heading text-sm font-bold text-content-primary">
                Bespoke Theme
              </div>
              <div className="mt-1.5 text-[10px] text-content-muted">
                Modular Dynamic Sections
              </div>
            </div>

            <div className="rounded-lg border border-forest-border/80 bg-forest-card p-3">
              <div className="text-[10px] font-mono text-sage-primary">Product Templates</div>
              <div className="mt-1 font-heading text-sm font-bold text-content-primary">
                Water Filtration
              </div>
              <div className="mt-1.5 text-[10px] text-content-muted">
                Specification Tabs & Filter Guide
              </div>
            </div>

            <div className="rounded-lg border border-forest-border/80 bg-forest-card p-3">
              <div className="text-[10px] font-mono text-sage-primary">Target Market</div>
              <div className="mt-1 font-heading text-sm font-bold text-content-primary">
                UAE Regional
              </div>
              <div className="mt-1.5 text-[10px] text-content-muted">
                Dubai & Abu Dhabi Clients
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-lg bg-forest-card/60 px-3 py-1.5 text-xs font-mono text-content-secondary">
            <span>Shopify Liquid • Custom Sections • Cart Drawer Enhancements</span>
            <span className="text-sage-primary">Live Store</span>
          </div>
        </div>
      );

    default:
      return null;
  }
}

export default ProjectPreviewMockup;
