import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import DroneCard from '../components/DroneCard'
import ShopCard from '../components/ShopCard'
import { Hero as AnimatedHero } from '@/components/ui/animated-hero'
import { DroneAiAssistant } from '@/components/ui/drone-ai-assistant'
import { DroneBlueprint3D } from '@/components/ui/drone-blueprint-3d'
import TiltedGridHeroDemo from '@/components/ui/tilted-grid-demo'
import droneService from '../services/droneService'
import { normalizeDrone } from '../lib/format'
import {
  categoriesData,
  stepsData,
  whyChooseData,
  featuredShops,
  statsData,
} from '../data/mockData'

// ── Hero Slides ──────────────────────────────────────────────────────────
const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=2070&q=85',
    fallback: 'https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=2070&q=85',
    bgColor: '#050a14',
    tag: 'Dual-Camera Travel Drone',
    title: 'Phantom Pro X',
    subtitle: 'Chase the View',
    description: 'Industry-leading 4K dual-camera imaging with intelligent flight modes for every mission.',
    cta: 'Rent Now',
    ctaLink: '/drones',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=2070&q=85',
    fallback: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=2070&q=85',
    bgColor: '#08060f',
    tag: 'High-Speed FPV Racing Drone',
    title: 'AeroVision FPV',
    subtitle: 'Speed Meets Precision',
    description: 'Ultra-low latency control system with cinematic stabilization for adrenaline-fueled flights.',
    cta: 'Explore Fleet',
    ctaLink: '/drones',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1455156218388-5e61b526818b?auto=format&fit=crop&w=2070&q=85',
    fallback: 'https://images.unsplash.com/photo-1455156218388-5e61b526818b?auto=format&fit=crop&w=2070&q=85',
    bgColor: '#030d06',
    tag: 'Survey & Precision Agriculture',
    title: 'AgriSense X1',
    subtitle: 'Precision From Above',
    description: 'Multi-spectral sensors and GPS waypoints for complete field coverage and smart farming.',
    cta: 'Learn More',
    ctaLink: '/how-it-works',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=2070&q=85',
    fallback: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2070&q=85',
    bgColor: '#030810',
    tag: 'Thermal & Night Vision Drone',
    title: 'Nighthawk Elite',
    subtitle: 'Dominate the Dark',
    description: 'Thermal imaging and night-vision capabilities for 24/7 surveillance and rescue operations.',
    cta: 'Book a Demo',
    ctaLink: '/drones',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2070&q=85',
    fallback: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=2070&q=85',
    bgColor: '#080f1a',
    tag: 'Ultra-Portable Foldable Drone',
    title: 'Mini Scout 3',
    subtitle: 'Adventure Awaits',
    description: 'Weighs under 250g. Folds to pocket size. Shoots cinema-quality 4K wherever you go.',
    cta: 'View Details',
    ctaLink: '/drones',
  },
  {
    id: 6,
    image: '/drone-red-top.jpg',
    fallback: '/drone-red-side.jpg',
    bgColor: '#0d0808',
    objectPosition: 'center center',
    objectFit: 'contain',
    tag: 'Industrial Inspection Drone',
    title: 'Raptor X',
    subtitle: 'Red. Ready. Ruthless.',
    description: 'Military-grade body with red-accent motors. Built for infrastructure inspection and industrial surveillance.',
    cta: 'Rent Now',
    ctaLink: '/drones',
  },
  {
    id: 7,
    image: '/drone-red-side.jpg',
    fallback: '/drone-red-front.jpg',
    bgColor: '#0d0808',
    objectPosition: 'center center',
    objectFit: 'contain',
    tag: 'Heavy-Lift Payload Drone',
    title: 'Raptor X — Tactical',
    subtitle: 'Built for the Field.',
    description: 'Side-mounted payload bay, retractable landing gear, and 50-min flight time under full load.',
    cta: 'View Specs',
    ctaLink: '/drones',
  },
  {
    id: 8,
    image: '/drone-red-front.jpg',
    fallback: '/drone-red-top.jpg',
    bgColor: '#0d0808',
    objectPosition: 'center center',
    objectFit: 'contain',
    tag: 'Multi-Mission Combat Drone',
    title: 'Raptor X — Stealth',
    subtitle: 'Every Mission. Zero Compromise.',
    description: 'Low-profile body, wide-angle 6K camera and AI-powered target tracking for every terrain.',
    cta: 'Book Now',
    ctaLink: '/drones',
  },
]

// ── Use Cases data ────────────────────────────────────────────────────────
const useCases = [
  {
    id: 1,
    icon: 'eco',
    label: 'Agriculture',
    title: 'Smart Crop Management',
    desc: 'Multi-spectral imaging and precision spraying to monitor crop health and boost yield across every field.',
    img: 'https://images.unsplash.com/photo-1455156218388-5e61b526818b?auto=format&fit=crop&w=900&q=80',
    color: '#34d399',
  },
  {
    id: 2,
    icon: 'construction',
    label: 'Infrastructure',
    title: 'Survey & Inspection',
    desc: 'High-accuracy RTK mapping and thermal inspection of power lines, towers, and bridges at scale.',
    img: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=900&q=80',
    color: '#5b5bd6',
  },
  {
    id: 3,
    icon: 'videocam',
    label: 'Cinematography',
    title: 'Cinematic Aerial Shots',
    desc: 'Hasselblad-grade optics and 3-axis gimbal stabilization for broadcast-quality aerial footage.',
    img: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=900&q=80',
    color: '#a8aaf4',
  },
  {
    id: 4,
    icon: 'health_and_safety',
    label: 'Public Safety',
    title: 'Search & Rescue',
    desc: 'Thermal night-vision and real-time telemetry to locate and assist in emergency response missions.',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=900&q=80',
    color: '#ff9966',
  },
]

// ── Product showcase data (DJI-style large cards) ─────────────────────────
const productShowcase = [
  {
    id: 'p1',
    badge: 'Best Seller',
    name: 'Raptor X Industrial',
    tagline: 'Fly Heavy. Fly Smart.',
    specs: ['6K Wide + Thermal', '50 Min Flight', 'IP54 Rated', 'AI Obstacle'],
    price: '₹150/day',
    image: '/drone-red-top.jpg',
    bgFrom: '#1a0505',
    bgTo: '#0d0808',
    accent: '#ff4444',
    ctaLink: '/drones',
  },
  {
    id: 'p2',
    badge: 'Pro Grade',
    name: 'Raptor X Tactical',
    tagline: 'Built for the Field.',
    specs: ['AI Target Track', '50 Min Flight', '6K Sensor', 'Payload Bay'],
    price: '₹160/day',
    image: '/drone-red-side.jpg',
    bgFrom: '#0a0a1a',
    bgTo: '#060612',
    accent: '#5b5bd6',
    ctaLink: '/drones',
  },
  {
    id: 'p3',
    badge: 'New Arrival',
    name: 'AgriSense X1',
    tagline: 'Precision From Above.',
    specs: ['Multi-Spectral', '45 Min Flight', 'RTK GPS', '10L Tank'],
    price: '₹120/day',
    image: '/drone-phantom-top.png',
    bgFrom: '#061209',
    bgTo: '#040c05',
    accent: '#34d399',
    ctaLink: '/drones',
  },
  {
    id: 'p4',
    badge: 'Most Booked',
    name: 'Phantom Pro X',
    tagline: 'Chase the View.',
    specs: ['4K Dual-Cam', '38 Min Flight', '12km Range', 'OmniSense'],
    price: '₹85/day',
    image: '/drone-triple-lens.jpg',
    bgFrom: '#050a16',
    bgTo: '#03080e',
    accent: '#a8aaf4',
    ctaLink: '/drones',
  },
]

const categoryIcons = {
  Camera: 'photo_camera',
  Video: 'videocam',
  Sprout: 'eco',
  Map: 'map',
  Layers: 'layers',
  ShieldAlert: 'health_and_safety',
}

const featureIcons = {
  Grid: 'grid_view',
  ShieldCheck: 'verified_user',
  Zap: 'bolt',
  DollarSign: 'payments',
  Clock: 'schedule',
  Compass: 'explore',
}

const stepIcons = {
  Search: 'search',
  Sliders: 'tune',
  CalendarCheck: 'event_available',
  Send: 'send',
}

// ── Hero Slider ──────────────────────────────────────────────────────────
function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [imgErrors, setImgErrors] = useState({})
  const total = heroSlides.length

  const goTo = useCallback((index) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent(index)
      setAnimating(false)
    }, 400)
  }, [animating])

  const prev = () => goTo((current - 1 + total) % total)
  const next = useCallback(() => goTo((current + 1) % total), [current, goTo, total])

  useEffect(() => {
    const timer = setInterval(next, 5500)
    return () => clearInterval(timer)
  }, [next])

  const slide = heroSlides[current]

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {heroSlides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === current ? 1 : 0, backgroundColor: s.bgColor }}
        >
          <img
            src={imgErrors[s.id] ? s.fallback : s.image}
            alt={s.title}
            className="w-full h-full"
            style={{
              objectFit: s.objectFit || 'cover',
              objectPosition: s.objectPosition || 'center center',
            }}
            loading={i === 0 ? 'eager' : 'lazy'}
            onError={() => setImgErrors(prev => ({ ...prev, [s.id]: true }))}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/5 to-transparent" />
        </div>
      ))}

      {/* Text — bottom-left DJI style */}
      <div
        className="absolute bottom-0 left-0 right-0 px-10 sm:px-16 lg:px-24 pb-14"
        style={{ opacity: animating ? 0 : 1, transition: 'opacity 0.4s ease' }}
      >
        <p
          className="text-[11px] font-semibold uppercase tracking-wide text-accent mb-3"
        >
          {slide.tag}
        </p>
        <h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-3"
        >
          {slide.title}
        </h1>
        <p
          className="text-xl sm:text-2xl font-medium text-white/80 mb-3"
        >
          {slide.subtitle}
        </p>
        <p className="text-[14px] text-white/55 max-w-sm mb-8 leading-relaxed hidden sm:block">
          {slide.description}
        </p>
        <div className="flex items-center gap-4">
          <Link
            to={slide.ctaLink}
            className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full text-[13px] font-semibold bg-fg text-canvas transition-all hover:opacity-90 active:scale-95"
          >
            {slide.cta}
            <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>arrow_forward</span>
          </Link>
          <Link
            to="/drones"
            className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full border border-white/25 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white text-[13px] font-semibold transition-all"
          >
            Explore Fleet
          </Link>
        </div>
      </div>

      {/* Right arrow */}
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/15 text-white transition-all active:scale-95 z-10"
        aria-label="Next"
      >
        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>chevron_right</span>
      </button>
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/15 text-white transition-all active:scale-95 z-10"
        aria-label="Prev"
      >
        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>chevron_left</span>
      </button>

      {/* Dot Indicators — bottom center */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          >
            <span
              className={`block rounded-full transition-all duration-300 ${i === current ? 'w-6 h-1 bg-white' : 'w-1 h-1 bg-white/35 hover:bg-white/60'
                }`}
            />
          </button>
        ))}
      </div>

      {/* Counter */}
      <div
        className="absolute bottom-10 right-8 text-white/35 text-[11px] z-10"
      >
        {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </div>
    </section>
  )
}


// -- Drone Video Section (mobile-first redesign) ----------------------------
function DroneVideoSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: `linear-gradient(180deg, #050508 0%, #07090e 40%, #050508 100%)` }}
    >
      {/* ── Top text block: always visible, never floats over video ── */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-10 pb-6 sm:pt-14 sm:pb-8 text-center">
        {/* Badge */}
        <span
          className="inline-flex items-center gap-2 bg-white/[0.05] border border-[#00f0ff]/25 text-[#00f0ff] px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest mb-5"
          style={{ fontFamily: `JetBrains Mono, monospace` }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
          Drones In Action — Real Use Cases
        </span>

        {/* Headline */}
        <h2
          className="text-[26px] sm:text-[40px] lg:text-[52px] font-bold text-white leading-tight tracking-tight mb-4"
          style={{ fontFamily: `Space Grotesk, sans-serif` }}
        >
          Drones That{` `}
          <span style={{
            background: `linear-gradient(90deg, #00f0ff, #0066ff)`,
            WebkitBackgroundClip: `text`,
            WebkitTextFillColor: `transparent`,
          }}>
            Work For You
          </span>
        </h2>

        {/* Use-case pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { icon: `grass`, label: `Agriculture Spraying` },
            { icon: `emergency`, label: `Search & Rescue` },
            { icon: `domain`, label: `Infrastructure Scan` },
            { icon: `movie`, label: `Cinematic Shoots` },
          ].map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] text-white/55 border border-white/[0.09] bg-white/[0.03]"
              style={{ fontFamily: `JetBrains Mono, monospace` }}
            >
              <span className="material-symbols-outlined text-[#00f0ff]/70" style={{ fontSize: `13px`, fontVariationSettings: `"FILL" 1` }}>{item.icon}</span>
              {item.label}
            </span>
          ))}
        </div>
      </div>

      {/* ── Video container ── */}
      <div
        className="relative mx-3 sm:mx-6 lg:mx-10 xl:mx-auto xl:max-w-[1200px] rounded-xl sm:rounded-2xl overflow-hidden"
        style={{
          boxShadow: `0 0 60px rgba(0,240,255,0.08), 0 20px 60px rgba(0,0,0,0.6)`,
          border: `1px solid rgba(255,255,255,0.07)`,
        }}
      >
        <div className="relative w-full" style={{ paddingBottom: `56.25%` }}>
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source
              src="https://static.antigravity.tech/assets/24d6e5eb2c341855ace4158e5a84223f/First-flight-En.mp4"
              type="video/mp4"
            />
            <source
              src="https://static.antigravity.tech/assets/1380414017d6d572f4e97778a7932cc6/Common-flight-gameplay-En.mp4"
              type="video/mp4"
            />
          </video>
          {/* Subtle top & bottom vignette */}
          <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none" style={{ height: `14%`, background: `linear-gradient(to bottom, rgba(7,9,14,0.85) 0%, transparent 100%)` }} />
          <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none" style={{ height: `18%`, background: `linear-gradient(to top, rgba(7,9,14,0.9) 0%, transparent 100%)` }} />
        </div>
      </div>

      {/* Bottom fade to page background */}
      <div className="h-4 sm:h-6" style={{ background: `linear-gradient(to bottom, transparent, #050508)` }} />
    </section>
  )
}



// -- Drone Hex Showcase (image section after video) -------------------------
function DroneHexShowcase() {
  const specs = [
    { label: "1 hr", sub: "with 10 kg payload" },
    { label: "5 hrs", sub: "no-payload endurance" },
    { label: "10 kg", sub: "max lift capacity" },
  ]
  const features = [
    { icon: "flight_takeoff", text: "5-hour endurance in no-payload configuration" },
    { icon: "camera", text: "Gimbal-stabilised 4K + thermal dual optics" },
    { icon: "shield", text: "Redundant 6-motor fail-safe flight system" },
    { icon: "location_on", text: "RTK GPS precision — 2 cm positioning accuracy" },
  ]
  return (
    <section
      className="relative overflow-hidden border-t border-white/[0.06]"
      style={{ background: "linear-gradient(180deg, #050508 0%, #07090e 50%, #050508 100%)" }}
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[1px] pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,240,255,0.4), transparent)" }}
      />
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 py-7 sm:py-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14">

          {/* Left image */}
          <div className="relative w-full lg:w-1/2 flex-shrink-0">
            <div
              className="absolute inset-0 rounded-3xl blur-[60px] pointer-events-none"
              style={{ background: "radial-gradient(ellipse at center, rgba(0,240,255,0.12) 0%, transparent 70%)" }}
            />
            <div
              className="relative rounded-2xl sm:rounded-3xl overflow-hidden"
              style={{
                border: "1px solid rgba(0,240,255,0.35)",
                boxShadow: "0 0 0 1px rgba(0,0,0,0.8), 0 0 40px rgba(0,240,255,0.15), 0 24px 60px rgba(0,0,0,0.7)",
                background: "#07090e",
              }}
            >
              {/* Fixed aspect box so object-cover crops cleanly */}
              <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <img
                  src="/drone-hex-showcase.jpg"
                  alt="Heavy-lift hexacopter drone with gimbal camera"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: "center 22%" }}
                />
                {/* Bottom gradient hides the original image spec text */}
                <div
                  className="absolute bottom-0 left-0 right-0 pointer-events-none"
                  style={{ height: "48%", background: "linear-gradient(to top, #07090e 38%, transparent 100%)" }}
                />
              </div>
              {/* Spec pills — below image on mobile so drone isn't covered; overlaid on sm+ */}
              <div className="grid grid-cols-3 gap-2 p-2.5 bg-[#07090e] border-t border-white/[0.08] sm:border-0 sm:bg-transparent sm:p-0 sm:absolute sm:bottom-4 sm:left-4 sm:right-4 sm:flex sm:flex-wrap sm:gap-2">
                {specs.map((s) => (
                  <div
                    key={s.label}
                    className="flex flex-col px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-xl backdrop-blur-sm"
                    style={{ background: "rgba(5,5,8,0.85)", border: "1px solid rgba(0,240,255,0.25)" }}
                  >
                    <span
                      className="text-[14px] sm:text-[18px] font-bold text-[#00f0ff] leading-tight"
                      style={{ fontFamily: "Space Grotesk, sans-serif" }}
                    >{s.label}</span>
                    <span
                      className="text-[9px] sm:text-[10px] text-white/50 leading-tight"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >{s.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right text */}
          <div className="w-full lg:w-1/2 space-y-5">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#00f0ff] border border-[#00f0ff]/25 bg-[#00f0ff]/[0.05]"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
              Heavy-Lift Class
            </span>

            <h2
              className="text-[28px] sm:text-[38px] lg:text-[46px] font-bold text-white leading-tight tracking-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Built for the{" "}
              <span style={{
                background: "linear-gradient(90deg, #00f0ff, #0066ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                Hardest Missions
              </span>
            </h2>

            <p className="text-[14px] sm:text-[15px] text-white/55 leading-relaxed max-w-lg">
              Our industrial hexacopter fleet carries thermal cameras, LiDAR sensors, and heavy payloads up to 10 kg — trusted by survey teams, emergency responders, and filmmakers across India.
            </p>

            <ul className="space-y-3">
              {features.map((feat) => (
                <li key={feat.text} className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined flex-shrink-0 text-[#00f0ff]"
                    style={{ fontSize: "18px", fontVariationSettings: "\"FILL\" 1", marginTop: "2px" }}
                  >{feat.icon}</span>
                  <span className="text-[13px] sm:text-[14px] text-white/65 leading-snug">{feat.text}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="/drones"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-[13px] font-bold text-[#001a2e] transition-all hover:opacity-90 hover:scale-[1.02]"
                style={{ background: "linear-gradient(90deg, #00f0ff, #0066ff)" }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>flight_takeoff</span>
                Browse Heavy-Lift Drones
              </a>
              <a
                href="/drones"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-[13px] font-semibold text-white/70 border border-white/15 hover:border-[#00f0ff]/40 hover:text-white transition-all"
              >
                View All Specs
                <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>arrow_forward</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

// ── DJI-Style Product Showcase ────────────────────────────────────────────
function ProductShowcase() {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 0)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }

  const scrollBy = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' })
  }

  return (
    <section className="relative bg-canvas py-12 overflow-hidden">
      {/* Subtle background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[300px] rounded-full blur-[140px] pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(ellipse, rgba(91,91,214,0.12) 0%, rgba(0,102,255,0.05) 50%, transparent 70%)' }}
      />

      {/* Header */}
      <div className="relative max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/[0.06]">
          {/* Left: Title & Subtitle */}
          <div className="max-w-xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[11px] font-semibold mb-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              OUR FLEET · COMMERCIAL & ENTERPRISE
            </div>
            <h2
              className="text-[34px] sm:text-[44px] font-bold text-white tracking-tight leading-[1.1]"
            >
              Drones Built for{' '}
              <span style={{ color: '#5b5bd6', }}>
                Every Mission
              </span>
            </h2>
            <p className="text-[14px] text-white/50 mt-3 leading-relaxed max-w-lg">
              Engineered for endurance, cinematic optics, and industrial payload. Certified and ready for deployment.
            </p>
          </div>

          {/* Middle & Right: Key Capabilities + Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6">
            {/* Quick feature highlights */}
            <div className="hidden xl:flex flex-col gap-1.5 text-[11px] text-white/60">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>6K Cinema & Thermal Imaging</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Up to 50 Min Extended Flight</span>
              </div>
            </div>

            {/* Actions: View All Button + Arrow Controls */}
            <div className="flex items-center gap-3">
              <Link
                to="/drones"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 hover:border-accent/40 bg-white/[0.04] hover:bg-accent/10 text-white hover:text-accent text-[12px] font-medium transition-all"
              >
                <span>View All Fleet</span>
                <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>arrow_forward</span>
              </Link>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => scrollBy(-1)}
                  disabled={!canScrollLeft}
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-white/60 hover:text-white hover:border-accent/50 hover:bg-accent/10 disabled:opacity-20 disabled:hover:border-white/15 disabled:hover:bg-transparent transition-all cursor-pointer"
                  aria-label="Previous"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>chevron_left</span>
                </button>
                <button
                  onClick={() => scrollBy(1)}
                  disabled={!canScrollRight}
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-white/60 hover:text-white hover:border-accent/50 hover:bg-accent/10 disabled:opacity-20 disabled:hover:border-white/15 disabled:hover:bg-transparent transition-all cursor-pointer"
                  aria-label="Next"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal scroll cards */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-4 overflow-x-auto scrollbar-hide pl-6 sm:pl-10 lg:pl-16 pr-6"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {productShowcase.map((p) => (
          <div
            key={p.id}
            className="shrink-0 relative rounded-2xl overflow-hidden group cursor-pointer"
            style={{
              width: 'clamp(300px, 38vw, 420px)',
              minHeight: '520px',
              background: `linear-gradient(160deg, ${p.bgFrom} 0%, ${p.bgTo} 100%)`,
              scrollSnapAlign: 'start',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            {/* Badge */}
            <div className="absolute top-5 left-5 z-10">
              <span
                className="text-[10px] font-bold uppercase tracking-wide px-3 py-1 rounded-full"
                style={{
                  color: p.accent,
                  background: `${p.accent}18`,
                  border: `1px solid ${p.accent}40`,
                }}
              >
                {p.badge}
              </span>
            </div>

            {/* Drone Image — large, centered */}
            <div className="w-full h-64 flex items-center justify-center pt-8 px-6">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-contain transition-transform duration-700"
                style={{ filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.8))' }}
              />
            </div>

            {/* Content */}
            <div className="p-6 mt-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide mb-1" style={{ color: p.accent, }}>
                DroneHub Series
              </p>
              <h3
                className="text-[24px] font-bold text-white tracking-tight mb-1"
              >
                {p.name}
              </h3>
              <p className="text-[14px] text-white/50 mb-5">{p.tagline}</p>

              {/* Specs row */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                {p.specs.map((spec, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 text-[11px] text-white/60"
                  >
                    <span
                      className="w-1 h-1 rounded-full shrink-0"
                      style={{ backgroundColor: p.accent }}
                    />
                    {spec}
                  </div>
                ))}
              </div>

              {/* Price + CTA */}
              <div className="flex items-center justify-between">
                <span
                  className="text-[20px] font-bold"
                  style={{ color: p.accent, }}
                >
                  {p.price}
                </span>
                <Link
                  to={p.ctaLink}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[12px] font-semibold transition-all active:scale-95"
                  style={{
                    color: p.accent,
                    border: `1px solid ${p.accent}50`,
                    background: `${p.accent}10`,
                  }}
                >
                  Rent Now
                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Accent glow */}
            <div
              className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
              style={{ background: `linear-gradient(to top, ${p.accent}08, transparent)` }}
            />
          </div>
        ))}

        {/* "See all" card */}
        <Link
          to="/drones"
          className="shrink-0 rounded-2xl border border-white/8 bg-white/3 hover:bg-white/6 flex flex-col items-center justify-center gap-4 transition-all group"
          style={{ width: 'clamp(200px, 20vw, 260px)', minHeight: '520px', scrollSnapAlign: 'start' }}
        >
          <div className="w-14 h-14 rounded-full border border-white/15 flex items-center justify-center group-hover:border-accent/40 transition-colors">
            <span className="material-symbols-outlined text-white/40 group-hover:text-accent transition-colors" style={{ fontSize: '24px' }}>
              arrow_forward
            </span>
          </div>
          <span className="text-[14px] font-semibold text-white/50 group-hover:text-white/80 transition-colors text-center px-6">
            View All Drones
          </span>
        </Link>
      </div>
    </section>
  )
}

// ── Use Cases Section ─────────────────────────────────────────────────────
function UseCasesSection() {
  return (
    <section
      className="relative overflow-hidden border-t border-white/[0.06] pt-7 pb-10 sm:pt-9 sm:pb-12"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #070a10 50%, #050508 100%)' }}
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[1px] pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(74,225,118,0.4), transparent)' }}
      />
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16">
        <div className="text-center mb-7">
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#4ae176] border border-[#4ae176]/25 bg-[#4ae176]/[0.05] mb-3"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ae176] animate-pulse" />
            Applications · Multi-Industry Fleet
          </span>
          <h2
            className="text-[30px] sm:text-[42px] font-bold text-white tracking-tight leading-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            One Platform.{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #4ae176, #00f0ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Every Use Case.
            </span>
          </h2>
          <p className="text-[14px] sm:text-[15px] text-white/50 mt-2.5 max-w-xl mx-auto">
            From crop spraying to cinematic aerial photography — DroneHub covers every professional mission.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {useCases.map((uc) => (
            <Link
              to="/drones"
              key={uc.id}
              className="group relative rounded-2xl overflow-hidden cursor-pointer border border-white/[0.08] hover:border-[#00f0ff]/35 transition-all duration-300"
              style={{ minHeight: '320px' }}
            >
              {/* Background image */}
              <img
                src={uc.img}
                alt={uc.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(to top, ${uc.color}18, transparent)` }}
              />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div
                  className="w-10 h-10 rounded-xl mb-4 flex items-center justify-center"
                  style={{ background: `${uc.color}20`, border: `1px solid ${uc.color}40` }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '20px', color: uc.color }}>
                    {uc.icon}
                  </span>
                </div>
                <span
                  className="text-[10px] font-bold uppercase tracking-wide mb-1"
                  style={{ color: uc.color, }}
                >
                  {uc.label}
                </span>
                <h3
                  className="text-[18px] font-bold text-white mb-2 leading-tight"
                >
                  {uc.title}
                </h3>
                <p className="text-[12px] text-white/50 leading-relaxed line-clamp-2">
                  {uc.desc}
                </p>
                <div
                  className="flex items-center gap-1 mt-4 text-[12px] font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                  style={{ color: uc.color }}
                >
                  Explore drones
                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// -- MagniPhy Animated Showcase ----------------------------------------------
function MagniShowcase() {
  const ref = useRef(null)
  const [triggered, setTriggered] = useState(false)
  const [runKey, setRunKey] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTriggered(true) },
      { threshold: 0.25 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  // Automatically repeat the takeoff + stat reveal animation every 5 seconds
  useEffect(() => {
    if (!triggered) return
    const timer = setInterval(() => {
      setRunKey((k) => k + 1)
    }, 5000)
    return () => clearInterval(timer)
  }, [triggered])

  const stats = [
    { label: "8", unit: "hrs", desc: "Battery Life", delay: "stat-reveal-1" },
    { label: "1.4", unit: "ft", desc: "Portability", delay: "stat-reveal-2" },
    { label: "2", unit: "min", desc: "Setup Time", delay: "stat-reveal-3" },
  ]

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050508 0%, #07090e 60%, #050508 100%)" }}
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(74,225,118,0.05) 0%, transparent 70%)" }}
      />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 py-10 sm:py-16">
        {/* Section header */}
        <div className="text-center mb-10">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#4ae176] border border-[#4ae176]/25 bg-[#4ae176]/[0.05] mb-5"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ae176] animate-pulse" />
            Survey-Class Sensor Payload
          </span>
          <h2
            className="text-[28px] sm:text-[40px] lg:text-[50px] font-bold text-white leading-tight tracking-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Magnetometer{" "}
            <span style={{
              background: "linear-gradient(90deg, #4ae176, #00f0ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Suspension Rig
            </span>
          </h2>
          <p className="mt-3 text-[14px] text-white/50 max-w-xl mx-auto">
            The MagniPhy sensor stays vertically oriented at all times — zero magnetic interference, full-day endurance.
          </p>
        </div>

        {/* Animation stage */}
        <div
          key={runKey}
          className="relative w-full max-w-[900px] mx-auto rounded-2xl sm:rounded-3xl overflow-hidden h-[340px] sm:h-[410px] md:h-[440px]"
          style={{
            background: "linear-gradient(180deg, #87ceeb 0%, #5ba3d9 52%, #2a6fa8 100%)",
            border: "1px solid rgba(74,225,118,0.30)",
            boxShadow: "0 0 0 1px rgba(0,0,0,0.8), 0 0 50px rgba(74,225,118,0.12), 0 24px 60px rgba(0,0,0,0.7)",
          }}
        >
          {/* Sky gradient overlay */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(135,206,235,0.92) 0%, rgba(91,163,217,0.95) 58%, rgba(42,111,168,1) 100%)" }} />

          {/* Realistic layered hills & ground terrain at bottom */}
          <svg
            viewBox="0 0 900 160"
            preserveAspectRatio="none"
            className="absolute left-0 right-0 w-full pointer-events-none"
            style={{ bottom: "36px", height: "34%" }}
          >
            {/* Distant mountain ridge */}
            <path d="M0,95 Q150,45 310,82 T620,72 T900,88 L900,160 L0,160 Z" fill="rgba(120,108,86,0.55)" />
            {/* Mid rolling hills */}
            <path d="M0,115 Q200,72 410,105 T760,92 L900,108 L900,160 L0,160 Z" fill="rgba(96,82,58,0.85)" />
            {/* Foreground ground */}
            <path d="M0,132 Q240,118 450,126 T900,128 L900,160 L0,160 Z" fill="#3a3327" />
          </svg>

          {/* Ground launchpad & shadow that shrinks as drone lifts off */}
          <div className="absolute left-[32%] sm:left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center bottom-[46px] sm:bottom-[42px]">
            <div
              className="w-20 sm:w-28 h-2.5 sm:h-3 rounded-full"
              style={{ background: "radial-gradient(ellipse, rgba(74,225,118,0.35) 0%, rgba(20,25,30,0.8) 65%, transparent 100%)", border: "1px solid rgba(74,225,118,0.25)" }}
            />
            {triggered && (
              <div
                className="ground-shadow-lift w-16 sm:w-24 h-2 sm:h-2.5 rounded-full -mt-2 sm:-mt-2.5"
                style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0.75) 0%, transparent 70%)" }}
              />
            )}
          </div>

          {/* SVG Hexacopter Drone + rope — lifts off from ground upward */}
          {triggered && (
            <div
              className="absolute left-[32%] sm:left-1/2 -translate-x-1/2 drone-fly-up w-[140px] sm:w-[200px] bottom-[68px] sm:bottom-[70px]"
            >
              <div className="flex flex-col items-center drone-hovering">
                {/* ── SVG Hexacopter ── */}
                <svg viewBox="0 0 200 130" className="w-[140px] sm:w-[200px] h-auto" xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible", filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.5))" }}>
                  <defs>
                    <radialGradient id="bodyGrad" cx="50%" cy="40%" r="60%">
                      <stop offset="0%" stopColor="#2a2a3a" />
                      <stop offset="100%" stopColor="#0d0d14" />
                    </radialGradient>
                    <radialGradient id="motorGrad" cx="50%" cy="30%" r="60%">
                      <stop offset="0%" stopColor="#444" />
                      <stop offset="100%" stopColor="#111" />
                    </radialGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="blur" />
                      <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                  </defs>

                  {/* ── 6 arms radiating from center ── */}
                  {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                    const rad = (angle * Math.PI) / 180
                    const x2 = 100 + Math.cos(rad) * 62
                    const y2 = 65 + Math.sin(rad) * 42
                    return (
                      <line key={i}
                        x1="100" y1="65"
                        x2={x2} y2={y2}
                        stroke="#333" strokeWidth="4" strokeLinecap="round"
                      />
                    )
                  })}

                  {/* ── Central body ── */}
                  <ellipse cx="100" cy="65" rx="22" ry="14" fill="url(#bodyGrad)" stroke="#444" strokeWidth="1.5" />
                  {/* Body top dome */}
                  <ellipse cx="100" cy="60" rx="14" ry="8" fill="#1e1e2e" stroke="#555" strokeWidth="1" />
                  {/* LED status light */}
                  <circle cx="100" cy="58" r="2.5" fill="#00f0ff" style={{ filter: "drop-shadow(0 0 4px #00f0ff)" }} />
                  {/* Body bottom */}
                  <ellipse cx="100" cy="70" rx="18" ry="8" fill="#141420" stroke="#333" strokeWidth="1" />

                  {/* ── 6 motor pods + spinning propellers ── */}
                  {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                    const rad = (angle * Math.PI) / 180
                    const mx = 100 + Math.cos(rad) * 62
                    const my = 65 + Math.sin(rad) * 42
                    const spinStyle = {
                      transformOrigin: `${mx}px ${my}px`,
                      animation: `propeller-spin ${i % 2 === 0 ? "0.3s" : "0.35s"} linear infinite`,
                    }
                    return (
                      <g key={i}>
                        {/* Motor pod */}
                        <circle cx={mx} cy={my} r="7" fill="url(#motorGrad)" stroke="#555" strokeWidth="1" />
                        <circle cx={mx} cy={my} r="3" fill="#222" stroke="#666" strokeWidth="0.5" />
                        {/* Propeller blades */}
                        <g style={spinStyle}>
                          <ellipse cx={mx} cy={my - 10} rx="3.5" ry="10" fill="rgba(100,180,255,0.35)" stroke="rgba(100,180,255,0.6)" strokeWidth="0.5" transform={`rotate(0,${mx},${my})`} />
                          <ellipse cx={mx} cy={my + 10} rx="3.5" ry="10" fill="rgba(100,180,255,0.35)" stroke="rgba(100,180,255,0.6)" strokeWidth="0.5" transform={`rotate(0,${mx},${my})`} />
                        </g>
                      </g>
                    )
                  })}

                  {/* ── Landing gear legs ── */}
                  <line x1="85" y1="77" x2="80" y2="92" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="115" y1="77" x2="120" y2="92" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="78" y1="92" x2="84" y2="92" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="116" y1="92" x2="122" y2="92" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />

                  {/* ── Camera gimbal ── */}
                  <line x1="100" y1="78" x2="100" y2="88" stroke="#444" strokeWidth="2" />
                  <circle cx="100" cy="93" r="6" fill="#1a1a2a" stroke="#555" strokeWidth="1.5" />
                  <circle cx="100" cy="93" r="3.5" fill="#0a0a14" stroke="#00f0ff" strokeWidth="0.8" style={{ filter: "drop-shadow(0 0 3px #00f0ff)" }} />
                  <circle cx="100" cy="93" r="1.5" fill="#00f0ff" opacity="0.8" />
                </svg>

                {/* Suspension cable */}
                <div
                  className={`h-[56px] sm:h-[90px] ${triggered ? "drone-rope" : ""}`}
                  style={{
                    width: "2px",
                    background: "linear-gradient(to bottom, rgba(50,50,70,0.9), rgba(50,50,70,0.3))",
                    transformOrigin: "top",
                  }}
                />
                {/* Magnetometer sensor pod */}
                <div
                  className="w-4 h-4 sm:w-6 sm:h-6 rounded-full"
                  style={{
                    background: "radial-gradient(circle at 35% 35%, #2a2a3a, #0d0d14)",
                    border: "1.5px solid rgba(74,225,118,0.6)",
                    boxShadow: "0 0 10px rgba(74,225,118,0.4)",
                  }}
                />
              </div>
            </div>
          )}

          {/* Stats — pop in one by one as drone lifts upward */}
          <div className="absolute right-3 sm:right-10 top-[44%] sm:top-1/2 -translate-y-1/2 flex flex-col gap-2.5 sm:gap-5 z-20">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`text-right px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl backdrop-blur-sm ${triggered ? s.delay : "opacity-0"}`}
                style={{ background: "rgba(255,255,255,0.22)", border: "1px solid rgba(255,255,255,0.32)" }}
              >
                <div
                  className="text-[20px] sm:text-[42px] font-bold leading-none"
                  style={{ fontFamily: "Space Grotesk, sans-serif", color: "rgba(10,14,20,0.92)" }}
                >
                  {s.label}
                  <span className="text-[11px] sm:text-[18px] font-normal ml-0.5 sm:ml-1 opacity-75">/{s.unit}</span>
                </div>
                <div
                  className="text-[9px] sm:text-[12px] font-bold uppercase tracking-wider mt-0.5"
                  style={{ fontFamily: "JetBrains Mono, monospace", color: "rgba(10,14,20,0.78)" }}
                >
                  {s.desc}
                </div>
                {i < stats.length - 1 && (
                  <div className="mt-1.5 sm:mt-2 border-t border-black/15 w-14 sm:w-20 ml-auto" />
                )}
              </div>
            ))}
          </div>

          {/* Bottom pill stats bar */}
          <div
            className="absolute bottom-0 left-0 right-0 flex flex-wrap gap-1.5 sm:gap-4 px-2 sm:px-4 py-2 justify-center"
            style={{ background: "rgba(5,5,8,0.90)", borderTop: "1px solid rgba(74,225,118,0.2)" }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-lg ${triggered ? s.delay : "opacity-0"}`}
                style={{ background: "rgba(74,225,118,0.08)", border: "1px solid rgba(74,225,118,0.2)" }}
              >
                <span className="text-[11px] sm:text-[16px] font-bold text-[#4ae176]" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{s.label} {s.unit}</span>
                <span className="text-[9px] sm:text-[10px] text-white/45 lowercase" style={{ fontFamily: "JetBrains Mono, monospace" }}>{s.desc.toLowerCase()}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Feature bullets below */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { icon: "battery_full", text: "8-hr endurance" },
            { icon: "straighten", text: "1.4 ft compact" },
            { icon: "timer", text: "2-min setup" },
            { icon: "hub", text: "Zero interference" },
          ].map((f) => (
            <div key={f.text} className="flex items-center gap-2 text-white/60 text-[13px]">
              <span className="material-symbols-outlined text-[#4ae176]" style={{ fontSize: "16px", fontVariationSettings: "\"FILL\" 1" }}>{f.icon}</span>
              {f.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Main Home ─────────────────────────────────────────────────────────────
// ── Animated Count-Up Hook ────────────────────────────────────────────────────
function useCountUp(target, duration, startTrigger) {
  if (duration === undefined) duration = 1800
  if (startTrigger === undefined) startTrigger = true
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!startTrigger) return
    let start = 0
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(start)
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, startTrigger])
  return count
}

// ── Marquee Ticker Strip ───────────────────────────────────────────────────────
const tickerItems = [
  { icon: 'flight_takeoff', text: '500+ Drones Available' },
  { icon: 'verified', text: 'DGCA Certified Fleet' },
  { icon: 'schedule', text: 'Same-Day Dispatch' },
  { icon: 'shield', text: 'Fully Insured Rentals' },
  { icon: 'star', text: '4.9 Avg Rating' },
  { icon: 'location_on', text: 'Pan-India Coverage' },
  { icon: 'bolt', text: 'Instant Booking Approval' },
  { icon: 'camera', text: '4K to 8K Optics' },
  { icon: 'battery_charging_full', text: '50 Min Max Endurance' },
  { icon: 'groups', text: '2,500+ Happy Pilots' },
]

function MarqueeTicker() {
  const doubled = [...tickerItems, ...tickerItems]
  return (
    <div className="relative overflow-hidden py-3 border-y border-white/[0.06]"
      style={{ background: 'linear-gradient(90deg, #07090e 0%, #0a0d15 50%, #07090e 100%)' }}>
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{ background: 'linear-gradient(90deg, #07090e, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{ background: 'linear-gradient(270deg, #07090e, transparent)' }} />
      <div className="animate-marquee flex gap-0 whitespace-nowrap" style={{ width: 'max-content' }}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 px-6 text-[11px] font-semibold uppercase tracking-widest text-white/50 hover:text-[#00f0ff] transition-colors cursor-default" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            <span className="material-symbols-outlined text-[#00f0ff]/60" style={{ fontSize: '14px', fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
            {item.text}
            <span className="mx-3 text-white/15">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}

// ── Animated Stats Banner ──────────────────────────────────────────────────────
function AnimatedStatsBanner() {
  const ref = useRef(null)
  const [triggered, setTriggered] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setTriggered(true) }, { threshold: 0.3 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  const drones = useCountUp(500, 1500, triggered)
  const shops = useCountUp(50, 1200, triggered)
  const customers = useCountUp(2500, 2000, triggered)
  const rentals = useCountUp(10000, 2500, triggered)
  const stats = [
    { label: 'Available Drones', value: drones, suffix: '+', icon: 'flight_takeoff', raw: false },
    { label: 'Rental Shops', value: shops, suffix: '+', icon: 'store', raw: false },
    { label: 'Happy Pilots', value: customers, suffix: '+', icon: 'groups', raw: false },
    { label: 'Successful Rentals', value: rentals >= 10000 ? '10,000' : rentals.toLocaleString('en-IN'), suffix: '+', icon: 'check_circle', raw: true },
  ]
  return (
    <section ref={ref} className="relative border-y border-white/5 py-10 overflow-hidden" style={{ background: 'linear-gradient(135deg, #07090e 0%, #0a0d15 100%)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(0,240,255,0.04) 0%, transparent 70%)' }} />
      <div className="absolute top-4 right-6 flex items-center gap-2 text-[11px] text-white/40" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
        <span className="relative flex h-2 w-2">
          <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-[#4ae176] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ae176]" />
        </span>
        LIVE PLATFORM DATA
      </div>
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-3 group">
              <div className="flex justify-center">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-110" style={{ background: 'rgba(0,240,255,0.08)', border: '1px solid rgba(0,240,255,0.2)' }}>
                  <span className="material-symbols-outlined text-[#00f0ff]" style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}>{stat.icon}</span>
                </div>
              </div>
              <div className="stat-glow text-[46px] sm:text-[54px] font-bold text-[#00f0ff] leading-none tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {stat.raw ? stat.value : stat.value.toLocaleString('en-IN')}{stat.suffix}
              </div>
              <div className="text-[11px] text-white/40 uppercase tracking-widest" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Full-Bleed Aerial Video Hero ──────────────────────────────────────────
const HERO_VIDEO_SOURCES = [
  {
    id: 'flight',
    label: 'Flight Reel',
    src: 'https://draganfly.com/wp-content/uploads/2022/03/DFLY-Hero-Video-FINAL-w_-Audio-Refreshed-March-2022-1-1.mp4#t=6',
  },
  {
    id: 'ops',
    label: 'Field Ops',
    src: 'https://customer-wnwmjzjhs9x0dezp.cloudflarestream.com/7542cf3205d44cdb455239208ab0c038/downloads/default.mp4',
  },
]

const HERO_MISSIONS = [
  {
    id: 'cinema',
    tab: 'Cinema 8K',
    name: 'Phantom Pro X',
    tagline: 'Dual-camera 8K RAW aerial cinema rig',
    image: '/drone-phantom-top.png',
    flight: '45 min',
    spec: '8K / 60fps',
    price: '₹2,500',
  },
  {
    id: 'heavy',
    tab: 'Heavy-Lift',
    name: 'Raptor X Tactical',
    tagline: 'Industrial 10 kg payload carrier with fail-safe',
    image: '/drone-red-top.jpg',
    flight: '50 min',
    spec: '10 kg Lift',
    price: '₹6,500',
  },
  {
    id: 'thermal',
    tab: 'Thermal RTK',
    name: 'Aero X4 Survey',
    tagline: '2 cm RTK GPS precision & thermal mapping',
    image: '/drone-aero-x4-front.png',
    flight: '42 min',
    spec: 'Thermal + RTK',
    price: '₹4,200',
  },
]

function AerialVideoHero() {
  const videoRef = useRef(null)
  const [sceneIdx, setSceneIdx] = useState(0)
  const [missionIdx, setMissionIdx] = useState(0)
  const [showBrandCard, setShowBrandCard] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const bumperTimerRef = useRef(null)
  const activeMission = HERO_MISSIONS[missionIdx]

  useEffect(() => {
    return () => {
      if (bumperTimerRef.current) window.clearTimeout(bumperTimerRef.current)
    }
  }, [])

  const switchScene = (idx) => {
    if (bumperTimerRef.current) window.clearTimeout(bumperTimerRef.current)
    setShowBrandCard(false)
    setVideoReady(idx !== 0)
    setSceneIdx(idx)
    window.requestAnimationFrame(() => {
      videoRef.current?.load()
      videoRef.current?.play().catch(() => { })
    })
  }

  const startOffset = sceneIdx === 0 ? 6 : 0

  const handleLoadedMetadata = () => {
    const v = videoRef.current
    if (!v) return
    if (startOffset > 0 && v.duration > startOffset + 10) {
      if (v.currentTime < startOffset - 0.5) v.currentTime = startOffset
    } else {
      setVideoReady(true)
    }
  }

  // Cover external intro & outro completely with DroneHub · www.mni-project.app
  const handleTimeUpdate = () => {
    const v = videoRef.current
    if (!v || !v.duration || showBrandCard) return
    if (!videoReady && v.currentTime >= startOffset - 0.25) {
      setVideoReady(true)
    }
    const outroCut = sceneIdx === 0 ? 8.5 : 2.0
    if (v.currentTime >= v.duration - outroCut) {
      setShowBrandCard(true)
      v.pause()
      bumperTimerRef.current = window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = startOffset
          videoRef.current.play().catch(() => { })
        }
        setShowBrandCard(false)
      }, 2500)
    }
  }

  return (
    <section className="relative w-full h-[85vh] min-h-[540px] max-h-[840px] overflow-hidden bg-[#050508]">
      {/* Autoplay looping aerial MP4 video — hidden until past 6s intro */}
      <video
        key={HERO_VIDEO_SOURCES[sceneIdx].id}
        ref={videoRef}
        className={`absolute inset-0 w-full h-full object-cover scale-[1.02] transition-opacity duration-500 ${videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        autoPlay
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
      >
        <source src={HERO_VIDEO_SOURCES[sceneIdx].src} type="video/mp4" />
        <source src={HERO_VIDEO_SOURCES[(sceneIdx + 1) % 2].src} type="video/mp4" />
      </video>

      {/* Solid DroneHub Brand Bumper (covers intro seek + outro so external logo never flashes) */}
      <div
        className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-300 pointer-events-none bg-[#050508] ${showBrandCard || !videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(0,240,255,0.12) 0%, transparent 70%)',
        }}
      >
        <div
          className="text-[40px] sm:text-[64px] font-bold tracking-tight text-white leading-none"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          DRONE<span className="text-[#00f0ff]">HUB</span>
        </div>
        <div
          className="mt-2 text-[11px] sm:text-[13px] tracking-[0.38em] uppercase text-white/60"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          ABOVE ALL ELSE · ON-DEMAND FLEET
        </div>
        <div
          className="mt-5 px-4 py-1.5 rounded-full text-[11px] sm:text-[13px] font-semibold tracking-widest text-[#00f0ff] border border-[#00f0ff]/35 bg-[#00f0ff]/[0.06]"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          www.mni-project.app
        </div>
      </div>

      {/* Subtle top & bottom cinematic vignettes — keeps video bright & visible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(5,5,8,0.48) 0%, rgba(5,5,8,0.22) 60%, rgba(5,5,8,0.55) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,5,8,0.68) 0%, transparent 26%, transparent 68%, #050508 100%)',
        }}
      />

      {/* Foreground Content — Centered, Minimal, Flagship Cinematic */}
      <div className="relative z-10 h-full max-w-[1100px] mx-auto px-5 sm:px-10 pt-24 pb-16 flex flex-col items-center justify-center text-center">
        <h1
          className="text-[38px] sm:text-[58px] lg:text-[72px] font-bold text-white leading-[1.04] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Creating The{' '}
          <span
            style={{
              background: 'linear-gradient(90deg, #ffffff 0%, #00f0ff 55%, #38bdf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Future of Flight
          </span>
        </h1>

        <p className="mt-4 text-[14px] sm:text-[18px] text-white/85 leading-relaxed max-w-2xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          Cinema, thermal, mapping, and heavy-lift drones available for instant daily rental from verified local hubs.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 mt-7">
          <Link
            to="/drones"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[13px] sm:text-[14px] font-bold text-[#001a2e] transition-all hover:opacity-95 hover:scale-[1.03] active:scale-95"
            style={{
              background: 'linear-gradient(90deg, #00f0ff, #0066ff)',
              boxShadow: '0 0 30px rgba(0,240,255,0.4)',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>flight_takeoff</span>
            Explore Fleet
          </Link>
          <Link
            to="/how-it-works"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[13px] sm:text-[14px] font-semibold text-white border border-white/30 bg-black/35 backdrop-blur-md hover:border-[#00f0ff]/60 hover:bg-black/55 transition-all"
          >
            How It Works
            <span className="material-symbols-outlined" style={{ fontSize: '17px' }}>arrow_forward</span>
          </Link>
        </div>

        {/* Sleek floating glass pill strip */}
        <div
          className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 py-2 rounded-full border border-white/15 bg-black/40 backdrop-blur-md text-[11px] text-white/80"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ae176] animate-pulse" />
            500+ Ready Drones
          </span>
          <span className="text-white/25">·</span>
          <span>DGCA Certified</span>
          <span className="text-white/25">·</span>
          <span>Same-Day Dispatch</span>
          <span className="text-white/25 hidden sm:inline">·</span>
          <span className="hidden sm:inline text-[#00f0ff]">4.9 ★ Rated</span>
        </div>
      </div>

      {/* Bottom-center subtle scroll indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 pointer-events-none hidden sm:flex flex-col items-center gap-1">
        <span
          className="text-[10px] uppercase tracking-[0.25em] text-white/50"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          Scroll to Explore
        </span>
        <span className="material-symbols-outlined text-[#00f0ff] animate-bounce" style={{ fontSize: '18px' }}>
          keyboard_arrow_down
        </span>
      </div>
    </section>
  )
}

function Home() {
  // Featured drones come from the live catalogue (admin-added drones included)
  const [featuredDrones, setFeaturedDrones] = useState([])
  useEffect(() => {
    let alive = true
    droneService
      .getDrones({ limit: 50, sort: 'recommended' })
      .then((res) => {
        if (!alive) return
        const list = (res?.drones || []).map(normalizeDrone)
        const popular = list.filter((d) => d.status === 'available' && (d.popular || d.recommended))
        setFeaturedDrones((popular.length >= 6 ? popular : list).slice(0, 6))
      })
      .catch(() => { })
    return () => {
      alive = false
    }
  }, [])
  return (
    <div className="bg-canvas overflow-hidden">

      {/* ── FULL-BLEED AERIAL VIDEO HERO ───────────────────────────────── */}
      <AerialVideoHero />

      {/* ── MARQUEE TICKER DIVIDER ─────────────────────────────────────── */}
      <MarqueeTicker />

      {/* ── FRAMED FLEET SPOTLIGHT SLIDER ──────────────────────────────── */}
      <section className="relative bg-[#050508] pt-5 pb-8 sm:pt-7 sm:pb-10">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[1px] pointer-events-none"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.35), transparent)' }}
        />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-10 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <span
                className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#00f0ff] mb-1"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
                Featured Fleet Spotlight
              </span>
              <h2
                className="text-[22px] sm:text-[28px] font-bold text-white tracking-tight leading-tight"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Mission-Ready{' '}
                <span
                  style={{
                    background: 'linear-gradient(90deg, #00f0ff, #0066ff)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Aircraft
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['4K–8K Cinema', 'Thermal', '10 kg Lift'].map((tag) => (
                <span
                  key={tag}
                  className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full text-[10px] text-white/55 border border-white/10 bg-white/[0.03]"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {tag}
                </span>
              ))}
              <Link
                to="/drones"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold text-[#00f0ff] border border-[#00f0ff]/30 bg-[#00f0ff]/[0.06] hover:bg-[#00f0ff]/[0.14] transition-all"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                View All Models →
              </Link>
            </div>
          </div>
          <div
            className="rounded-2xl sm:rounded-3xl overflow-hidden"
            style={{ boxShadow: '0 0 50px rgba(0,240,255,0.08), 0 24px 60px rgba(0,0,0,0.65)' }}
          >
            <TiltedGridHeroDemo />
          </div>
        </div>
      </section>

      {/* ── DRONE VIDEO ─────────────────────────────────────────────────── */}
      <DroneVideoSection />

      {/* ── DRONE HEX SHOWCASE ───────────────────────────────────────────── */}
      <DroneHexShowcase />

      {/* ── PRODUCT SHOWCASE (DJI-style horizontal cards) ───────────────── */}
      <ProductShowcase />

      {/* ── 3D INTERACTIVE WIREFRAME DRONE BLUEPRINT ────────────────────── */}
      <DroneBlueprint3D />

      {/* ── USE CASES ───────────────────────────────────────────────────── */}
      <UseCasesSection />

      {/* ── CATEGORIES ──────────────────────────────────────────────────── */}
      <section className="bg-canvas py-10">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-6">
            <span
              className="text-[11px] font-semibold uppercase tracking-wide text-accent"
            >
              Browse by Use Case
            </span>
            <h2
              className="text-[32px] font-bold text-white mt-3 tracking-tight"
            >
              Drone Categories
            </h2>
            <p className="text-[14px] text-white/35 mt-2">Find the perfect drone for your mission.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {categoriesData.map((cat, i) => (
              <Link
                key={i}
                to="/drones"
                className="group flex flex-col items-center gap-3 p-6 bg-white/3 border border-white/5 hover:border-accent/30 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/6"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 group-hover:bg-accent/10 border border-white/8 group-hover:border-accent/30 flex items-center justify-center transition-all">
                  <span
                    className="material-symbols-outlined text-white/40 group-hover:text-accent transition-colors"
                    style={{ fontSize: '22px' }}
                  >
                    {categoryIcons[cat.iconName] || 'flight'}
                  </span>
                </div>
                <span className="text-[12px] font-medium text-white/50 group-hover:text-white/90 text-center transition-colors leading-tight">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED DRONES ─────────────────────────────────────────────── */}
      <section className="bg-canvas py-10">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <span
                className="text-[11px] font-semibold uppercase tracking-wide text-accent"
              >
                Top Rated Fleet
              </span>
              <h2
                className="text-[32px] font-bold text-white mt-2 tracking-tight"
              >
                Featured Drones
              </h2>
              <p className="text-[13px] text-white/35 mt-1">Popular rental drones ready for dispatch.</p>
            </div>
            <Link
              to="/drones"
              className="flex items-center gap-1.5 text-[13px] text-white/40 hover:text-white font-medium transition-colors whitespace-nowrap border border-white/10 hover:border-white/25 px-4 py-2 rounded-full"
            >
              View All
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredDrones.map((drone) => (
              <DroneCard key={drone._id} drone={drone} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────────────────── */}
      <section className="bg-canvas py-10">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-6">
            <span
              className="text-[11px] font-semibold uppercase tracking-wide text-accent"
            >
              Simple Process
            </span>
            <h2
              className="text-[32px] font-bold text-white mt-3 tracking-tight"
            >
              How It Works
            </h2>
            <p className="text-[14px] text-white/35 mt-2">Get in the air in four easy steps.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stepsData.map((step, i) => (
              <div
                key={i}
                className="relative p-6 bg-white/3 border border-white/5 hover:border-accent/20 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 group"
              >
                <div
                  className="absolute top-5 right-5 font-semibold text-[40px] text-white/5 leading-none select-none"
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="w-11 h-11 rounded-xl bg-accent/8 border border-accent/15 flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-accent" style={{ fontSize: '20px' }}>
                    {stepIcons[step.iconName] || 'flight'}
                  </span>
                </div>
                <h3
                  className="text-[16px] font-semibold text-white mb-2"
                >
                  {step.title}
                </h3>
                <p className="text-[13px] text-white/40 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BANNER (animated) ──────────────────────────────────────────── */}
      <AnimatedStatsBanner />

      {/* ── WHY CHOOSE US ───────────────────────────────────────────────── */}
      <section className="bg-canvas py-10">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-6">
            <span
              className="text-[11px] font-semibold uppercase tracking-wide text-emerald-400"
            >
              Our Edge
            </span>
            <h2
              className="text-[32px] font-bold text-white mt-3 tracking-tight"
            >
              Why Choose DroneHub?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyChooseData.map((item, i) => (
              <div
                key={i}
                className="p-6 bg-white/3 border border-white/5 hover:border-emerald-500/25 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500/8 border border-emerald-500/15 flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-emerald-400" style={{ fontSize: '20px' }}>
                    {featureIcons[item.iconName] || 'star'}
                  </span>
                </div>
                <h3
                  className="text-[16px] font-semibold text-white mb-2"
                >
                  {item.title}
                </h3>
                <p className="text-[13px] text-white/40 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED SHOPS ──────────────────────────────────────────────── */}
      <section id="shops" className="bg-canvas py-10">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <span
                className="text-[11px] font-semibold uppercase tracking-wide text-accent-ink"
              >
                Certified Hosts
              </span>
              <h2
                className="text-[32px] font-bold text-white mt-2 tracking-tight"
              >
                Featured Rental Shops
              </h2>
              <p className="text-[13px] text-white/35 mt-1">Rent from verified local store owners.</p>
            </div>
            <Link
              to="/drones"
              className="flex items-center gap-1.5 text-[13px] text-white/40 hover:text-white font-medium transition-colors whitespace-nowrap border border-white/10 hover:border-white/25 px-4 py-2 rounded-full"
            >
              Explore
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredShops.map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
          </div>
        </div>
      </section>

      {/* -- MAGNI ANIMATED SHOWCASE ------------------------------------------ */}
      <MagniShowcase />

      {/* ── DRONEHUB AI THINKING ORB & INPUT ─────────────────────────────── */}
      <DroneAiAssistant />

      {/* ── ANIMATED DRONE HERO CTA (framer-motion spring finale) ─────────── */}
      <AnimatedHero />

    </div>
  )
}

export default Home
