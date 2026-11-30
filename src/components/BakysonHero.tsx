'use client'

import React, { useEffect, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react'
import { heroSlides } from '@/data/heroData'
import HeroMainPlaceholder from './HeroMainPlaceholder'

const pad = (value: number) => String(value).padStart(2, '0')

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

const subscribeReducedMotion = (callback: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION_QUERY)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches

export default function BakysonHero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false
  )
  const paused = userPaused || reduceMotion

  const slide = heroSlides[index]
  const total = heroSlides.length

  // Auto-advance. Re-runs on index change so manual selection resets the timer.
  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % total)
    }, 7000)
    return () => window.clearInterval(timer)
  }, [paused, index, total])

  const jumpTo = (next: number) => {
    setIndex(next)
    setUserPaused(false)
  }

  return (
    <section className="w-full bg-[#d6dad8] p-3 sm:p-6 lg:p-8">
      {/* Outer device / browser shell */}
      <div className="relative mx-auto w-full max-w-[1400px] rounded-[26px] bg-[#f4f5f4] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.18)] sm:rounded-[32px] sm:p-6 lg:p-8 xl:p-10">
        {/* Top header */}
        <header className="relative z-30 flex items-center justify-between gap-4 pb-5 lg:pb-4">
          <a
            href="#top"
            aria-label="Bakyson — back to top"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3694f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f5f4]"
          >
            <Image
              src="/images/logo/bakyson-logo.svg"
              alt="Bakyson"
              width={150}
              height={34}
              className="h-6 w-auto sm:h-7"
              priority
            />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center md:flex"
          >
            <div className="flex items-center gap-7 rounded-full border border-black/15 bg-white/60 px-7 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-black/70 backdrop-blur-sm">
              <a href="/about" className="transition-colors hover:text-[#0A0A0A]">
                About
              </a>
              <a href="#systems" className="transition-colors hover:text-[#0A0A0A]">
                Systems
              </a>
              <a href="/services" className="transition-colors hover:text-[#0A0A0A]">
                Industries
              </a>
              <a href="#contact" className="transition-colors hover:text-[#0A0A0A]">
                Contact
              </a>
            </div>
          </nav>

          <div className="hidden md:flex">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#0A0A0A] py-1.5 pl-5 pr-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-[#f3694f] hover:text-[#0A0A0A]"
            >
              <span>Book a Demo</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0A0A0A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] py-1 pl-3.5 pr-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white"
            >
              <span>Book</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0A0A0A]">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/20 text-[#0A0A0A]"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="mb-5 rounded-2xl border border-black/10 bg-white p-4 shadow-lg md:hidden">
            <div className="flex flex-col gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-black/70">
              <a href="/about" onClick={() => setMobileMenuOpen(false)}>
                About
              </a>
              <a href="#systems" onClick={() => setMobileMenuOpen(false)}>
                Systems
              </a>
              <a href="/services" onClick={() => setMobileMenuOpen(false)}>
                Industries
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </a>
            </div>
          </div>
        )}

        {/* Hero stage */}
        <div
          className="relative mt-1 w-full lg:h-[660px] xl:h-[700px]"
          role="region"
          aria-roledescription="carousel"
          aria-label="Industries we serve"
        >
          {/* Editorial block — lives inside the notch on desktop */}
          <div className="relative z-20 flex w-full flex-col lg:absolute lg:left-0 lg:top-0 lg:h-[45.5%] lg:w-[50.5%] lg:pb-4 lg:pr-10 xl:h-[48%] xl:w-[39%] xl:pr-5">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[10px] bg-black/5 sm:h-11 sm:w-11 sm:rounded-[12px]">
                <Image
                  src={slide.thumbnail}
                  alt=""
                  fill
                  sizes="44px"
                  className="hero-duotone object-cover"
                />
              </div>
              <span aria-hidden="true" className="hidden h-8 w-px bg-black/15 sm:block" />
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f3694f]" />
              <span className="min-w-0 text-[10px] font-semibold uppercase leading-tight tracking-[0.14em] text-[#0A0A0A] sm:text-[11px] sm:tracking-[0.18em]">
                {slide.model}
              </span>
              <span className="ml-auto shrink-0 whitespace-nowrap text-[10px] font-semibold tabular-nums tracking-[0.1em] text-black/60 sm:text-[11px] sm:tracking-[0.12em]">
                {pad(index + 1)} <span className="text-black/25">/</span> {pad(total)}
              </span>
            </div>

            <h1 className="mt-3 max-w-[560px] text-balance text-[clamp(26px,2.75vw,36px)] font-semibold leading-[1.05] tracking-[-0.035em] text-[#0A0A0A]">
              {slide.headline}
            </h1>

            <p className="mt-2.5 max-w-[440px] text-[14px] leading-[1.5] text-black/65 sm:text-[15px]">
              {slide.subhead}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-auto xl:gap-x-4">
              <a
                href="#contact"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#f3694f] px-6 text-[12px] font-semibold text-[#0A0A0A] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white xl:px-5"
              >
                {slide.primaryCta}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.2}
                />
              </a>

              <a
                href={slide.secondaryHref}
                className="group inline-flex items-center gap-1.5 border-b border-black/25 pb-0.5 text-[12px] font-semibold text-black/70 transition-colors duration-300 hover:border-[#f3694f] hover:text-[#0A0A0A]"
              >
                {slide.secondaryCta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {heroSlides.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-label={`Show ${item.model}`}
                    aria-current={i === index ? 'true' : undefined}
                    className={`h-[3px] rounded-full transition-all duration-300 ${
                      i === index ? 'w-7 bg-[#f3694f]' : 'w-4 bg-black/15 hover:bg-black/30'
                    }`}
                  />
                ))}
              </div>
              {!reduceMotion && (
                <button
                  type="button"
                  onClick={() => setUserPaused((value) => !value)}
                  aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
                  className="ml-auto flex h-6 w-6 items-center justify-center rounded-full border border-black/10 text-black/55 transition-colors hover:bg-black/5 hover:text-black"
                >
                  {userPaused ? (
                    <Play className="h-3 w-3" fill="currentColor" />
                  ) : (
                    <Pause className="h-3 w-3" fill="currentColor" />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Main media layer */}
          <div className="relative mt-6 h-[300px] w-full sm:h-[420px] lg:absolute lg:inset-0 lg:mt-0 lg:h-full">
            <HeroMainPlaceholder
              imageSrc={slide.media}
              imageAlt={`${slide.model} — ${slide.headline}`}
            />
          </div>

          {/* Desktop detail card — a triangle cut parallel to the main diagonal */}
          <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
            <div
              className="group pointer-events-auto absolute bottom-0 right-0 h-[44%] w-[31.5%] overflow-hidden bg-[#0A0A0A]"
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
            >
              <Image
                src={slide.detailMedia}
                alt=""
                fill
                sizes="32vw"
                className="object-cover opacity-35 grayscale transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]/25" />
              <div className="absolute bottom-0 right-0 flex max-w-[86%] flex-col items-end p-5 text-right lg:p-6">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-px w-5 bg-[#f3694f]" />
                  <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/70">
                    In detail
                  </span>
                </div>
                <p className="mt-2 max-w-[240px] text-[14px] font-medium leading-snug text-white">
                  {slide.headline}
                </p>
                <a
                  href={slide.secondaryHref}
                  className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
                >
                  Explore <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Mobile detail strip */}
          <div className="mt-4 lg:hidden">
            <div className="relative overflow-hidden rounded-[24px] bg-[#0A0A0A] p-5 text-white">
              <Image
                src={slide.detailMedia}
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-25 grayscale"
              />
              <div className="relative z-10">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-px w-4 bg-[#f3694f]" />
                  <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/60">
                    In detail
                  </span>
                </div>
                <p className="mt-2 max-w-[240px] text-[16px] font-medium leading-snug">
                  {slide.headline}
                </p>
                <a
                  href={slide.secondaryHref}
                  className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60"
                >
                  Explore <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
