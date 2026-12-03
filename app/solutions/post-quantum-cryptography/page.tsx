'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  ShieldCheck,
  Lock,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Calendar,
  Briefcase,
  AlertTriangle,
  Mail,
  Phone,
  Sparkles,
  FileCheck2,
  Compass
} from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { TrustGridForm } from '@/components/ui/trustgrid-form'
import { WhatsAppCTA } from '@/components/ui/whatsapp-cta'
import { HeroCanvas } from '@/components/ui/hero-canvas'
import { BorderBeam } from '@/components/ui/border-beam'
import { trackCTA } from '@/lib/analytics'
import {
  pqcHeroMetrics,
  challengeVectors,
  urgencyPillars,
  pqcCapabilities,
  industryApplications,
  readinessFrameworkPhases,
  businessOutcomes,
  practiceAlignments,
  singlePartnerPillars,
  PqcCapability
} from '@/lib/post-quantum-cryptography-data'

type CapabilityFilter =
  | 'All'
  | PqcCapability['category']

type IntakeMode = 'assessment' | 'briefing'

const CAPABILITY_FILTERS: CapabilityFilter[] = [
  'All',
  'Assessment & Discovery',
  'Strategy & Architecture',
  'AI & Network Protection',
  'Managed Governance'
]

export default function PostQuantumCryptographyPage() {
  const [activeCapabilityFilter, setActiveCapabilityFilter] = useState<CapabilityFilter>('All')
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>(industryApplications[0].id)
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0)
  const [intakeMode, setIntakeMode] = useState<IntakeMode>('assessment')

  const filteredCapabilities = useMemo(() => {
    if (activeCapabilityFilter === 'All') return pqcCapabilities
    return pqcCapabilities.filter((cap) => cap.category === activeCapabilityFilter)
  }, [activeCapabilityFilter])

  const selectedIndustry = useMemo(() => {
    return (
      industryApplications.find((item) => item.id === selectedIndustryId) ||
      industryApplications[0]
    )
  }, [selectedIndustryId])

  const activePhase = readinessFrameworkPhases[activePhaseIndex] || readinessFrameworkPhases[0]

  const scrollToIntake = (mode: IntakeMode, ctaLabel: string, sectionName: string) => {
    setIntakeMode(mode)
    trackCTA(ctaLabel, '#quantum-readiness-intake', sectionName, 'solutions_post_quantum_cryptography')
    if (typeof window !== 'undefined') {
      const el = document.getElementById('quantum-readiness-intake')
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 88
        window.scrollTo({ top, behavior: 'smooth' })
      }
    }
  }

  return (
    <div className="page-wrapper bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white">
      <SiteHeader />

      {/* =================================================================== */}
      {/* SECTION 1: HERO */}
      {/* =================================================================== */}
      <section
        id="hero"
        className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden bg-white text-slate-900 border-b border-slate-200"
      >
        <HeroCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-transparent to-white pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            {/* Solution Category Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold tracking-wide uppercase mb-6 backdrop-blur-md">
              <Lock size={14} className="text-blue-600" />
              <span>Post-Quantum Cryptography &amp; Quantum-Safe Security Engineering</span>
            </div>

            {/* Hero Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12] mb-6">
              Future-Proof Enterprise Security{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600">
                for the Quantum Era
              </span>
            </h1>

            {/* Hero Subheadline */}
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mb-9">
              Protect critical data, digital identities, certificates, AI systems, and enterprise
              infrastructure against emerging quantum computing threats through comprehensive
              cryptographic modernization and quantum-safe security engineering.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() =>
                  scrollToIntake('assessment', 'Book Quantum Readiness Assessment', 'Hero')
                }
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                <Calendar size={16} />
                <span>Book Quantum Readiness Assessment</span>
                <ArrowRight size={16} />
              </button>

              <Link
                href="/book?topic=Post-Quantum%20Cryptography%20%26%20Quantum-Safe%20Security"
                onClick={() =>
                  trackCTA(
                    'Speak to a Quantum Security Architect',
                    '/book',
                    'Hero',
                    'solutions_post_quantum_cryptography'
                  )
                }
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 font-semibold text-sm shadow-md transition-all"
              >
                <ShieldCheck size={16} className="text-cyan-400" />
                <span>Speak to a Quantum Security Architect</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* Executive Readiness Telemetry Strip */}
          <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {pqcHeroMetrics.map((metric) => (
              <div
                key={metric.label}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 shadow-sm"
              >
                <div className={`text-xl sm:text-2xl font-black font-mono ${metric.accent}`}>
                  {metric.value}
                </div>
                <div className="text-xs font-bold text-white uppercase tracking-wider mt-1">
                  {metric.label}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In-Page Quick Navigation Bar */}
      <nav
        aria-label="Solution sections"
        className="bg-slate-900 text-slate-200 border-b border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs font-semibold">
          <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 pr-2 border-r border-slate-700 shrink-0">
            PQC SOLUTION
          </span>
          {[
            { href: '#challenge', label: 'The Challenge' },
            { href: '#capabilities', label: '7 Core Capabilities' },
            { href: '#industries', label: '10 Industry Applications' },
            { href: '#framework', label: '6-Phase Framework' },
            { href: '#outcomes', label: 'Business Outcomes' },
            { href: '#why-trustgrid', label: 'Why TRUSTGRID.AI' },
            { href: '#quantum-readiness-intake', label: 'Start Readiness Journey' }
          ].map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              {nav.label}
            </a>
          ))}
        </div>
      </nav>

      {/* =================================================================== */}
      {/* SECTION 2: THE CHALLENGE */}
      {/* =================================================================== */}
      <section id="challenge" className="py-20 bg-white border-b border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200/80 inline-block mb-3">
              The Enterprise Quantum Challenge
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Cryptographic Vulnerability Is Already a Present-Day Enterprise Risk
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mt-3 leading-relaxed">
              Modern enterprise trust—spanning financial transactions, digital identities, network
              tunnels, cloud infrastructure, and autonomous AI platforms—rests on public-key
              cryptography that quantum computing will break. Waiting for large-scale quantum
              hardware to arrive leaves organizations exposed well before decryption occurs.
            </p>
          </div>

          {/* 7 Threat Exposure Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {challengeVectors.map((vector, idx) => {
              const Icon = vector.icon
              const isWideLast = idx === challengeVectors.length - 1
              return (
                <div
                  key={vector.id}
                  className={`p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between ${
                    isWideLast ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100/80 text-blue-700 flex items-center justify-center shrink-0">
                          <Icon size={20} />
                        </div>
                        <span className="text-[11px] font-mono font-bold text-slate-500">
                          RISK VECTOR {vector.number}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-900 text-cyan-300">
                        {vector.severity}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-2">{vector.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{vector.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80">
                    <div className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                      <AlertTriangle size={14} className="text-amber-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-900">Enterprise Exposure:</strong>{' '}
                        {vector.enterpriseImpact}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Why Enterprises Need to Begin Preparation Today */}
          <div className="relative p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl overflow-hidden">
            <BorderBeam size={220} duration={10} colorFrom="#38bdf8" colorTo="#6366f1" />
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-slate-800">
                <div className="max-w-3xl">
                  <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">
                    Executive Imperative · Mosca&apos;s Risk Threshold
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                    Why Enterprises Must Begin Preparation Today
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
                    When data confidentiality shelf-life (X) plus enterprise cryptographic migration
                    duration (Y) exceeds the time until quantum decryption arrives (Z), sensitive
                    assets are already at risk. Cryptographic modernization is a multi-year systems
                    engineering program—not a last-minute software patch.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    scrollToIntake('assessment', 'Assess Quantum Risk Posture', 'Challenge')
                  }
                  className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                >
                  <span>Quantify Your Exposure</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {urgencyPillars.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/70"
                  >
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 block mb-2">
                      {pillar.label}
                    </span>
                    <h4 className="text-base font-bold text-white mb-2">{pillar.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 3: TRUSTGRID.AI CAPABILITIES */}
      {/* =================================================================== */}
      <section
        id="capabilities"
        className="py-20 bg-slate-50 border-b border-slate-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80 inline-block mb-3">
                TRUSTGRID.AI Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                End-to-End Post-Quantum Cryptography &amp; Quantum-Safe Engineering Offerings
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Seven modular, enterprise-scale engineering offerings extending TRUSTGRID.AI
                cybersecurity capabilities from executive readiness diagnostics and CBOM discovery to
                quantum-safe AI security, network modernization, and continuous governance.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                scrollToIntake('assessment', 'Scope PQC Capabilities', 'Capabilities')
              }
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 shrink-0 cursor-pointer"
            >
              <span>Scope Your PQC Program</span>
              <ArrowUpRight size={16} />
            </button>
          </div>

          {/* Interactive Capability Category Filter */}
          <div className="flex flex-wrap items-center gap-2 mb-10 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-xs w-fit max-w-full">
            {CAPABILITY_FILTERS.map((filter) => {
              const isActive = activeCapabilityFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveCapabilityFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {filter === 'All' ? 'All 7 Offerings' : filter}
                </button>
              )
            })}
          </div>

          {/* Capabilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCapabilities.map((cap) => {
              const Icon = cap.icon
              const spanFullOnSeven =
                activeCapabilityFilter === 'All' && cap.number === '07'
              return (
                <article
                  key={cap.id}
                  id={cap.id}
                  className={`p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between group scroll-mt-28 ${
                    spanFullOnSeven ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div className={spanFullOnSeven ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start' : ''}>
                    <div className={spanFullOnSeven ? 'lg:col-span-7' : ''}>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-[11px] font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200/70">
                          OFFERING {cap.number}
                        </span>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded">
                          {cap.badge}
                        </span>
                      </div>

                      <div className="flex items-start gap-3.5 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <Icon size={21} />
                        </div>
                        <div>
                          <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                            {cap.title}
                          </h3>
                          <p className="text-xs font-medium text-blue-700 mt-0.5">{cap.tagline}</p>
                        </div>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {cap.description}
                      </p>
                    </div>

                    <div className={spanFullOnSeven ? 'lg:col-span-5' : ''}>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 mb-5">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-3">
                          Core Engineering Scope
                        </span>
                        <ul className="space-y-2.5">
                          {cap.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-800"
                            >
                              <CheckCircle2
                                size={15}
                                className="text-blue-600 shrink-0 mt-0.5"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs text-slate-600 leading-snug">
                      <strong className="text-slate-900">Outcome:</strong> {cap.engineeringOutcome}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        scrollToIntake('assessment', `Inquire: ${cap.title}`, 'Capabilities')
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 shrink-0 cursor-pointer"
                    >
                      <span>Engage Architects</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 4: INDUSTRY APPLICATIONS (ALL 10 SECTORS) */}
      {/* =================================================================== */}
      <section
        id="industries"
        className="py-20 bg-white border-b border-slate-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200/80 inline-block mb-3">
              Industry Applications · 10 Mission-Critical Sectors
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Quantum-Safe Engineering Across Regulated &amp; High-Assurance Industries
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Every industry carries distinct data retention horizons, operational latency
              constraints, and regulatory mandates. Explore sector-specific challenges, quantum risk
              exposure, and measurable business outcomes across ten core enterprise environments.
            </p>
          </div>

          {/* Interactive Sector Selector Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {industryApplications.map((industry) => {
              const Icon = industry.icon
              const isSelected = selectedIndustry.id === industry.id
              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setSelectedIndustryId(industry.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400 hover:text-blue-700'
                  }`}
                >
                  <Icon size={15} className={isSelected ? 'text-cyan-400' : 'text-blue-600'} />
                  <span>{industry.name}</span>
                </button>
              )
            })}
          </div>

          {/* Featured Sector Deep-Dive Spotlight */}
          {(() => {
            const SelectedIcon = selectedIndustry.icon
            return (
              <div className="relative p-6 sm:p-8 lg:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl overflow-hidden mb-14">
                <BorderBeam size={200} duration={9} colorFrom="#38bdf8" colorTo="#818cf8" />
                <div className="relative z-10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-cyan-400 border border-blue-400/30 flex items-center justify-center shrink-0">
                        <SelectedIcon size={24} />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                          Sector Spotlight · {selectedIndustry.tag}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                          {selectedIndustry.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {selectedIndustry.priorityControls.map((control) => (
                        <span
                          key={control}
                          className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-200"
                        >
                          {control}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                    <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/70">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-300 block mb-2">
                        Challenges
                      </span>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        {selectedIndustry.challenges}
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-slate-800/60 border border-amber-500/30">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300 block mb-2">
                        Quantum Risk
                      </span>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        {selectedIndustry.quantumRisk}
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-slate-800/60 border border-emerald-500/30">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-300 block mb-2">
                        Business Outcome
                      </span>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        {selectedIndustry.businessOutcome}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })()}

          {/* Complete 10-Sector Executive Matrix (All 10 Rendered for Full Scannability) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industryApplications.map((industry) => {
              const Icon = industry.icon
              const isSelected = selectedIndustry.id === industry.id
              return (
                <div
                  key={industry.id}
                  id={`industry-${industry.id}`}
                  onClick={() => setSelectedIndustryId(industry.id)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/40 border-blue-500 shadow-md'
                      : 'bg-slate-50 border-slate-200 hover:border-blue-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200/80">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center shrink-0">
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
                          {industry.name}
                        </h3>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                          {industry.tag}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <div>
                      <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-blue-700 block mb-0.5">
                        Challenges
                      </span>
                      <p className="text-slate-600 leading-relaxed">{industry.challenges}</p>
                    </div>

                    <div>
                      <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-amber-700 block mb-0.5">
                        Quantum Risk
                      </span>
                      <p className="text-slate-600 leading-relaxed">{industry.quantumRisk}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-200/70">
                      <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-emerald-700 block mb-0.5">
                        Business Outcome
                      </span>
                      <p className="text-slate-800 font-medium leading-relaxed">
                        {industry.businessOutcome}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 5: TRUSTGRID QUANTUM READINESS FRAMEWORK (6 PHASES) */}
      {/* =================================================================== */}
      <section
        id="framework"
        className="py-20 bg-slate-50 border-b border-slate-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80 inline-block mb-3">
              TRUSTGRID Quantum Readiness Framework
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              A Disciplined 6-Phase Enterprise Cryptographic Modernization Lifecycle
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Structured, stage-gated engineering execution that transforms fragmented cryptographic
              exposure into continuous, board-governed quantum resilience without operational
              disruption.
            </p>
          </div>

          {/* Interactive 6-Phase Selector Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-8">
            {readinessFrameworkPhases.map((phase, idx) => {
              const isActive = idx === activePhaseIndex
              return (
                <button
                  key={phase.phase}
                  type="button"
                  onClick={() => setActivePhaseIndex(idx)}
                  className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
                  }`}
                >
                  <span
                    className={`text-[10px] font-mono font-bold uppercase tracking-widest block ${
                      isActive ? 'text-cyan-400' : 'text-blue-600'
                    }`}
                  >
                    {phase.phase}
                  </span>
                  <span className="text-sm sm:text-base font-extrabold mt-0.5 block">
                    {phase.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active Phase Blueprint Card */}
          <div className="relative p-7 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl overflow-hidden mb-10">
            <BorderBeam size={220} duration={8} colorFrom="#38bdf8" colorTo="#6366f1" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-cyan-300 text-xs font-mono font-bold mb-3">
                  <Compass size={13} />
                  <span>
                    {activePhase.phase.toUpperCase()} · STEP {activePhase.number} OF 06
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {activePhase.phase}: {activePhase.title}
                </h3>
                <p className="text-sm sm:text-base text-cyan-200/95 font-medium mt-2">
                  {activePhase.shortSummary}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed mt-4">
                  {activePhase.enterpriseDescription}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700/80">
                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-widest text-cyan-400 block mb-3">
                    Key Engineering Activities
                  </span>
                  <ul className="space-y-2">
                    {activePhase.keyActivities.map((act) => (
                      <li key={act} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-blue-950/60 border border-blue-700/40">
                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-widest text-blue-300 block mb-2">
                    Stage-Gate Deliverables
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activePhase.primaryOutputs.map((output) => (
                      <span
                        key={output}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-900/90 border border-blue-500/30 text-slate-100"
                      >
                        {output}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* All 6 Phases Concise Enterprise Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {readinessFrameworkPhases.map((phase, idx) => (
              <div
                key={phase.phase}
                onClick={() => setActivePhaseIndex(idx)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                  idx === activePhaseIndex
                    ? 'bg-white border-blue-500 shadow-md'
                    : 'bg-white border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase">
                    {phase.phase}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400">{phase.number}</span>
                </div>
                <h4 className="text-lg font-extrabold text-slate-900 mb-1.5">{phase.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {phase.shortSummary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 6: BUSINESS OUTCOMES */}
      {/* =================================================================== */}
      <section
        id="outcomes"
        className="py-20 bg-white border-b border-slate-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block mb-3">
              Measurable Business Outcomes
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Quantifiable Security, Agility &amp; Governance Value for the Enterprise
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              TRUSTGRID.AI anchors cryptographic modernization in verifiable executive outcomes—so
              CISOs, CIOs, CTOs, and Risk Committees gain durable risk reduction and capital clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessOutcomes.map((outcome) => {
              const Icon = outcome.icon
              return (
                <div
                  key={outcome.id}
                  className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
                        <Icon size={20} />
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {outcome.metricTag}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-slate-900 capitalize mb-2">
                      {outcome.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {outcome.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-start gap-2 text-xs font-semibold text-slate-800">
                    <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{outcome.measurableImpact}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 7: WHY TRUSTGRID.AI */}
      {/* =================================================================== */}
      <section
        id="why-trustgrid"
        className="py-20 bg-slate-900 text-white border-b border-slate-800 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mb-14">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 bg-blue-500/15 px-3 py-1 rounded-full border border-blue-400/30 inline-block mb-4">
              Why TRUSTGRID.AI
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-tight leading-tight">
              One Engineering Operating Partner Across AI Security, Cybersecurity, Infrastructure
              Modernization, Crypto Agility &amp; Quantum-Safe Transformation
            </h2>
            <p className="text-base sm:text-lg text-slate-300 mt-4 leading-relaxed">
              Post-quantum cryptography cannot succeed as an isolated compliance exercise bolted onto
              legacy systems. Because cryptographic keys, network fabrics, GPU clusters, and
              autonomous AI agents operate as one coupled architecture, TRUSTGRID.AI delivers
              quantum-safe security as an integrated extension of our core enterprise engineering
              practices.
            </p>

            {/* Single-Partner Convergence Pillars */}
            <div className="flex flex-wrap gap-2.5 mt-6">
              {singlePartnerPillars.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-cyan-300"
                >
                  <Sparkles size={13} className="text-blue-400" />
                  <span>{pillar}</span>
                </span>
              ))}
            </div>
          </div>

          {/* 4 Aligned Practice Areas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {practiceAlignments.map((practice) => {
              const Icon = practice.icon
              return (
                <div
                  key={practice.id}
                  className="p-7 rounded-2xl bg-slate-800/60 border border-slate-700/80 hover:border-blue-500/70 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-blue-500/20 border border-blue-400/30 text-cyan-400 flex items-center justify-center shrink-0">
                          <Icon size={21} />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 block">
                            {practice.roleBadge}
                          </span>
                          <h3 className="text-xl font-extrabold text-white">
                            {practice.practiceName}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed mb-5">
                      {practice.alignmentSummary}
                    </p>

                    <ul className="space-y-2.5 border-t border-slate-700/80 pt-4 mb-6">
                      {practice.integratedCapabilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                        >
                          <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={practice.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <span>Explore {practice.practiceName} Practice</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 8: CALL TO ACTION & QUANTUM READINESS INTAKE */}
      {/* =================================================================== */}
      <section
        id="quantum-readiness-intake"
        className="py-20 bg-slate-50 text-slate-900 relative overflow-hidden scroll-mt-24"
      >
        <HeroCanvas />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Executive CTA Banner */}
          <div className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white border border-blue-800/70 shadow-2xl overflow-hidden mb-14">
            <BorderBeam size={240} duration={9} colorFrom="#38bdf8" colorTo="#818cf8" />
            <div className="relative z-10 max-w-4xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 border border-blue-400/40 text-cyan-300 text-xs font-mono font-bold uppercase tracking-widest mb-4">
                <Lock size={13} />
                <span>Enterprise Quantum Modernization</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Start Your Quantum Readiness Journey
              </h2>
              <p className="text-base sm:text-lg text-slate-300 mt-4 max-w-2xl mx-auto leading-relaxed">
                Engage TRUSTGRID.AI&apos;s Principal Quantum Security &amp; Enterprise AI Architects
                to establish your cryptographic inventory, quantify HNDL exposure, and build a
                board-ready post-quantum roadmap.
              </p>

              {/* Required 3 CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
                <button
                  type="button"
                  onClick={() =>
                    scrollToIntake('assessment', 'Schedule Assessment', 'Final CTA')
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
                >
                  <FileCheck2 size={16} />
                  <span>Schedule Assessment</span>
                  <ArrowRight size={15} />
                </button>

                <Link
                  href="/book?topic=Post-Quantum%20Cryptography%20%26%20Quantum-Safe%20Security"
                  onClick={() =>
                    trackCTA(
                      'Talk To An Architect',
                      '/book',
                      'Final CTA',
                      'solutions_post_quantum_cryptography'
                    )
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-semibold text-sm shadow-md transition-all"
                >
                  <Calendar size={16} className="text-blue-600" />
                  <span>Talk To An Architect</span>
                  <ArrowUpRight size={15} />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    scrollToIntake('briefing', 'Request Executive Briefing', 'Final CTA')
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white border border-slate-600 font-semibold text-sm transition-all cursor-pointer"
                >
                  <Briefcase size={16} className="text-cyan-400" />
                  <span>Request Executive Briefing</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Embedded Intake Form & Executive Scoping Gate */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-700 font-bold px-2.5 py-1 rounded bg-blue-100 border border-blue-200 inline-block mb-3">
                {intakeMode === 'briefing'
                  ? 'Board & C-Suite Executive Briefing'
                  : 'Quantum Readiness Assessment Gate'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {intakeMode === 'briefing'
                  ? 'Request a Private Quantum Executive Briefing'
                  : 'Initiate Your Enterprise Quantum Readiness Assessment'}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                {intakeMode === 'briefing'
                  ? 'Equip your Board, CISO, CIO, and Risk Committee with a tailored briefing covering HNDL exposure, NIST FIPS 203/204/205 timelines, CBOM governance, and AI infrastructure protection.'
                  : 'Connect directly with TRUSTGRID.AI security architects to scope your cryptographic discovery, Enterprise CBOM creation, and prioritized post-quantum transition roadmap.'}
              </p>

              {/* Mode Switcher */}
              <div className="inline-flex p-1 rounded-xl bg-white border border-slate-200 mt-6 shadow-xs">
                <button
                  type="button"
                  onClick={() => setIntakeMode('assessment')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    intakeMode === 'assessment'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Schedule Assessment
                </button>
                <button
                  type="button"
                  onClick={() => setIntakeMode('briefing')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    intakeMode === 'briefing'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Request Executive Briefing
                </button>
              </div>

              <div className="space-y-4 mt-6">
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                  <div className="text-xs font-bold text-blue-700">
                    Structured Executive Deliverables
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Current state cryptographic baseline, HNDL enterprise risk profile, CBOM
                    scoping blueprint, and sequenced post-quantum migration priorities.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                  <div className="text-xs font-bold text-emerald-700">
                    Mutual NDA &amp; Sovereign Security Assurance
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    All cryptographic discovery, key-management reviews, and architecture briefings
                    are conducted under strict enterprise NDA and sovereign data controls.
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-blue-600" />
                  <span>Direct Advisory: advisory@trustgrid.ai</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-blue-600" />
                  <span>
                    Global Response:{' '}
                    <a
                      href="tel:+16507724145"
                      className="hover:text-blue-600 transition-colors text-slate-700 font-semibold"
                    >
                      +1 650 772 4145
                    </a>
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <WhatsAppCTA
                  inline
                  label="Direct Quantum Advisory on WhatsApp"
                  customMessage="Hi TRUSTGRID.AI team, I would like to discuss Post-Quantum Cryptography & Quantum-Safe Security Engineering and schedule a Quantum Readiness Assessment."
                />
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white text-slate-900 shadow-2xl border border-slate-200">
              <div className="mb-6">
                <h4 className="text-xl font-bold text-slate-900">
                  {intakeMode === 'briefing'
                    ? 'Request Executive Briefing'
                    : 'Schedule Quantum Readiness Assessment'}
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Submit your enterprise scope below. A Principal Quantum Security Architect will
                  respond within 4 business hours.
                </p>
              </div>

              <TrustGridForm
                key={intakeMode}
                variant={intakeMode === 'briefing' ? 'strategy_session' : 'diagnostic'}
                formId={
                  intakeMode === 'briefing'
                    ? 'form_pqc_executive_briefing'
                    : 'form_pqc_quantum_readiness'
                }
                formName={
                  intakeMode === 'briefing'
                    ? 'Post-Quantum Cryptography Executive Briefing'
                    : 'Post-Quantum Cryptography Quantum Readiness Assessment'
                }
                ctaSource="solutions_post_quantum_cryptography"
                defaultSolution="AI Cybersecurity & Quantum-Safe Defense (PQC)"
                includeRequirement={true}
              />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
