import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";

const DRONE_RIBBON_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1200&q=80",
    alt: "Phantom Pro X dual-camera drone",
  },
  {
    src: "/drone-red-top.jpg",
    alt: "Raptor X industrial inspection drone",
  },
  {
    src: "https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=1200&q=80",
    alt: "AeroVision FPV high-speed drone",
  },
  {
    src: "/drone-aero-x4-front.png",
    alt: "Aero X4 front profile",
  },
  {
    src: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=1200&q=80",
    alt: "Autonomous survey quadcopter",
  },
  {
    src: "/drone-red-side.jpg",
    alt: "Raptor X tactical heavy-lift drone",
  },
  {
    src: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
    alt: "Aerial mapping aircraft",
  },
  {
    src: "/drone-phantom-top.png",
    alt: "Phantom top view",
  },
  {
    src: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&w=1200&q=80",
    alt: "Cinematic 8K drone in flight",
  },
  {
    src: "/drone-red-front.jpg",
    alt: "Raptor X stealth drone",
  },
];

export default function TiltedGridHeroDemo() {
  return (
    <TiltedGridHero
      images={DRONE_RIBBON_IMAGES}
      className="h-[460px] sm:h-[520px] w-full rounded-2xl sm:rounded-3xl border border-white/10 bg-[#07090e]"
    >
      <div className="relative z-10 flex h-full flex-col items-center justify-between py-10 text-center pointer-events-none">
        <div className="px-6">
          <h3
            className="text-balance text-2xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Every aircraft,{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #00f0ff, #0066ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              ready for takeoff.
            </span>
          </h3>
        </div>
        <p className="max-w-md text-balance px-6 text-xs sm:text-sm text-white/55">
          4K–8K cinema quads, thermal survey rigs, and 10 kg heavy-lift fleets streaming across every mission profile.
        </p>
      </div>
    </TiltedGridHero>
  );
}

export { DRONE_RIBBON_IMAGES };
