import React, { useEffect, useRef, useState } from "react"
import { RotateCcw, RotateCw, RefreshCw, Play, Pause, MoveHorizontal } from "lucide-react"

interface Vec3 {
  x: number
  y: number
  z: number
}

interface Edge {
  a: number
  b: number
  accent?: boolean
  thin?: boolean
}

function buildQuadcopterModel() {
  const verts: Vec3[] = []
  const edges: Edge[] = []

  const addV = (x: number, y: number, z: number) => {
    verts.push({ x, y, z })
    return verts.length - 1
  }
  const addE = (a: number, b: number, accent = false, thin = false) => {
    edges.push({ a, b, accent, thin })
  }
  const connectLoop = (ids: number[], accent = false, thin = false) => {
    for (let i = 0; i < ids.length; i++) {
      addE(ids[i], ids[(i + 1) % ids.length], accent, thin)
    }
  }

  // 1. Sleek fuselage (top & bottom rings + nose + tail)
  const topRing = [
    addV(-0.22, -0.14, 0.58), // front-left
    addV(0.22, -0.14, 0.58),  // front-right
    addV(0.32, -0.16, 0.12),  // mid-right
    addV(0.24, -0.14, -0.62), // rear-right
    addV(-0.24, -0.14, -0.62),// rear-left
    addV(-0.32, -0.16, 0.12), // mid-left
  ]
  const botRing = [
    addV(-0.20, 0.12, 0.54),
    addV(0.20, 0.12, 0.54),
    addV(0.26, 0.14, 0.12),
    addV(0.20, 0.11, -0.58),
    addV(-0.20, 0.11, -0.58),
    addV(-0.26, 0.14, 0.12),
  ]
  connectLoop(topRing)
  connectLoop(botRing)
  for (let i = 0; i < topRing.length; i++) addE(topRing[i], botRing[i])

  // Top spine & battery hatch detail
  const spineFront = addV(0, -0.21, 0.42)
  const spineRear = addV(0, -0.20, -0.50)
  addE(spineFront, spineRear, true)
  addE(topRing[0], spineFront, false, true)
  addE(topRing[1], spineFront, false, true)
  addE(topRing[3], spineRear, false, true)
  addE(topRing[4], spineRear, false, true)

  // Front dual obstacle sensors
  const sensorL = addV(-0.12, -0.02, 0.62)
  const sensorR = addV(0.12, -0.02, 0.62)
  const sensorL2 = addV(-0.07, -0.02, 0.62)
  const sensorR2 = addV(0.07, -0.02, 0.62)
  addE(sensorL, sensorL2, true)
  addE(sensorR, sensorR2, true)

  // 2. 3-axis Camera Gimbal under the nose
  const gimTop = addV(0, 0.13, 0.42)
  const gimMid = addV(0, 0.25, 0.46)
  addE(gimTop, gimMid, true)
  const camFront = [
    addV(-0.11, 0.21, 0.58),
    addV(0.11, 0.21, 0.58),
    addV(0.11, 0.37, 0.58),
    addV(-0.11, 0.37, 0.58),
  ]
  const camBack = [
    addV(-0.10, 0.21, 0.36),
    addV(0.10, 0.21, 0.36),
    addV(0.10, 0.37, 0.36),
    addV(-0.10, 0.37, 0.36),
  ]
  connectLoop(camFront, true)
  connectLoop(camBack, false, true)
  for (let i = 0; i < 4; i++) addE(camFront[i], camBack[i], false, true)
  // Lens octagon
  const lensPts: number[] = []
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    lensPts.push(addV(Math.cos(a) * 0.065, 0.29 + Math.sin(a) * 0.065, 0.60))
  }
  connectLoop(lensPts, true)

  // 3. 4 Arms + Motors + Landing Legs + Propellers
  const arms = [
    { root: { x: -0.25, y: -0.02, z: 0.25 }, tip: { x: -1.08, y: -0.10, z: 0.85 } },
    { root: { x: 0.25, y: -0.02, z: 0.25 }, tip: { x: 1.08, y: -0.10, z: 0.85 } },
    { root: { x: -0.24, y: 0.0, z: -0.28 }, tip: { x: -1.02, y: -0.02, z: -0.82 } },
    { root: { x: 0.24, y: 0.0, z: -0.28 }, tip: { x: 1.02, y: -0.02, z: -0.82 } },
  ]

  const motorCenters: { center: Vec3; propIndexStart: number; propRadius: number }[] = []

  arms.forEach(({ root, tip }) => {
    const rTop = addV(root.x, root.y - 0.04, root.z)
    const rBot = addV(root.x, root.y + 0.04, root.z)
    const tTop = addV(tip.x, tip.y - 0.04, tip.z)
    const tBot = addV(tip.x, tip.y + 0.04, tip.z)
    addE(rTop, tTop)
    addE(rBot, tBot)
    addE(tTop, tBot)

    // Landing leg under motor
    const legBot = addV(tip.x * 1.02, tip.y + 0.26, tip.z * 1.01)
    addE(tBot, legBot)

    // Motor pod ring (top & bottom)
    const mTop: number[] = []
    const mBot: number[] = []
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      mTop.push(addV(tip.x + Math.cos(a) * 0.08, tip.y - 0.09, tip.z + Math.sin(a) * 0.08))
      mBot.push(addV(tip.x + Math.cos(a) * 0.08, tip.y + 0.02, tip.z + Math.sin(a) * 0.08))
    }
    connectLoop(mTop, true)
    connectLoop(mBot, false, true)
    for (let i = 0; i < 8; i += 2) addE(mTop[i], mBot[i], false, true)

    motorCenters.push({
      center: { x: tip.x, y: tip.y - 0.11, z: tip.z },
      propIndexStart: verts.length,
      propRadius: 0.56,
    })
  })

  return { verts, edges, motorCenters }
}

const MODEL = buildQuadcopterModel()

export function DroneBlueprint3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const yawRef = useRef(-0.55) // initial 3/4 angle matching user's blueprint screenshot
  const pitchRef = useRef(0.32)
  const velYawRef = useRef(0)
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  })
  const autoSpinRef = useRef(true)
  const propAngleRef = useRef(0)

  const [autoSpin, setAutoSpin] = useState(true)
  const [cyanMode, setCyanMode] = useState(false)
  const cyanModeRef = useRef(false)
  const [angles, setAngles] = useState({ yaw: 328, pitch: 18 })

  useEffect(() => {
    autoSpinRef.current = autoSpin
  }, [autoSpin])

  useEffect(() => {
    cyanModeRef.current = cyanMode
  }, [cyanMode])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    let frameCount = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const w = parent.clientWidth
      const h = parent.clientHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener("resize", resize)

    const project = (v: Vec3, yaw: number, pitch: number, cx: number, cy: number, scale: number) => {
      const cyw = Math.cos(yaw)
      const syw = Math.sin(yaw)
      const x1 = v.x * cyw - v.z * syw
      const z1 = v.x * syw + v.z * cyw

      const cp = Math.cos(pitch)
      const sp = Math.sin(pitch)
      const y2 = v.y * cp - z1 * sp
      const z2 = v.y * sp + z1 * cp

      const dist = 4.2
      const f = dist / (dist - z2)
      return {
        x: cx + x1 * scale * f,
        y: cy + y2 * scale * f,
        z: z2,
      }
    }

    const render = () => {
      if (!dragRef.current.active) {
        if (Math.abs(velYawRef.current) > 0.0004) {
          yawRef.current += velYawRef.current
          velYawRef.current *= 0.93
        } else if (autoSpinRef.current) {
          yawRef.current += 0.0055
        }
      }
      propAngleRef.current += autoSpinRef.current ? 0.18 : 0.05

      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h * 0.48
      const scale = Math.min(w * 0.34, h * 0.44, 210)
      const yaw = yawRef.current
      const pitch = pitchRef.current

      // Project base model vertices
      const projected = MODEL.verts.map((v) => project(v, yaw, pitch, cx, cy, scale))

      const isCyan = cyanModeRef.current
      const mainStroke = isCyan ? "rgba(0, 240, 255, 0.92)" : "rgba(255, 255, 255, 0.92)"
      const accentStroke = isCyan ? "#4ae176" : "#00f0ff"
      const thinStroke = isCyan ? "rgba(0, 240, 255, 0.35)" : "rgba(255, 255, 255, 0.38)"

      // Draw wireframe edges
      MODEL.edges.forEach((e) => {
        const p1 = projected[e.a]
        const p2 = projected[e.b]
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.strokeStyle = e.accent ? accentStroke : e.thin ? thinStroke : mainStroke
        ctx.lineWidth = e.accent ? 1.8 : e.thin ? 1 : 1.5
        ctx.stroke()
      })

      // Draw 4 spinning wireframe propeller blades + rotor disc rings
      MODEL.motorCenters.forEach((m, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1
        const a0 = propAngleRef.current * dir + idx * 0.9
        const r = m.propRadius

        // Subtle rotor sweep circle
        ctx.beginPath()
        for (let i = 0; i <= 24; i++) {
          const ang = (i / 24) * Math.PI * 2
          const pt = project(
            {
              x: m.center.x + Math.cos(ang) * r,
              y: m.center.y,
              z: m.center.z + Math.sin(ang) * r,
            },
            yaw,
            pitch,
            cx,
            cy,
            scale
          )
          if (i === 0) ctx.moveTo(pt.x, pt.y)
          else ctx.lineTo(pt.x, pt.y)
        }
        ctx.strokeStyle = isCyan ? "rgba(0, 240, 255, 0.16)" : "rgba(255, 255, 255, 0.14)"
        ctx.lineWidth = 1
        ctx.stroke()

        // 2 sleek propeller blades per motor
        for (let b = 0; b < 2; b++) {
          const ba = a0 + b * Math.PI
          const tipX = m.center.x + Math.cos(ba) * r
          const tipZ = m.center.z + Math.sin(ba) * r
          const perpX = -Math.sin(ba) * 0.065
          const perpZ = Math.cos(ba) * 0.065

          const hub = project(m.center, yaw, pitch, cx, cy, scale)
          const mid1 = project(
            {
              x: m.center.x + Math.cos(ba) * r * 0.55 + perpX,
              y: m.center.y,
              z: m.center.z + Math.sin(ba) * r * 0.55 + perpZ,
            },
            yaw,
            pitch,
            cx,
            cy,
            scale
          )
          const tip = project({ x: tipX, y: m.center.y, z: tipZ }, yaw, pitch, cx, cy, scale)
          const mid2 = project(
            {
              x: m.center.x + Math.cos(ba) * r * 0.55 - perpX,
              y: m.center.y,
              z: m.center.z + Math.sin(ba) * r * 0.55 - perpZ,
            },
            yaw,
            pitch,
            cx,
            cy,
            scale
          )

          ctx.beginPath()
          ctx.moveTo(hub.x, hub.y)
          ctx.lineTo(mid1.x, mid1.y)
          ctx.lineTo(tip.x, tip.y)
          ctx.lineTo(mid2.x, mid2.y)
          ctx.closePath()
          ctx.fillStyle = isCyan ? "rgba(0, 240, 255, 0.14)" : "rgba(255, 255, 255, 0.12)"
          ctx.fill()
          ctx.strokeStyle = mainStroke
          ctx.lineWidth = 1.25
          ctx.stroke()
        }
      })

      frameCount++
      if (frameCount % 6 === 0) {
        const degY = (((Math.round((yaw * 180) / Math.PI) % 360) + 360) % 360)
        const degP = Math.round((pitch * 180) / Math.PI)
        setAngles({ yaw: degY, pitch: degP })
      }

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY }
    velYawRef.current = 0
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.lastX
    const dy = e.clientY - dragRef.current.lastY
    dragRef.current.lastX = e.clientX
    dragRef.current.lastY = e.clientY
    const dYaw = dx * 0.011
    yawRef.current += dYaw
    velYawRef.current = dYaw * 0.85
    pitchRef.current = Math.max(-0.55, Math.min(0.95, pitchRef.current + dy * 0.008))
  }

  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current.active = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const nudgeRotate = (dir: number) => {
    setAutoSpin(false)
    velYawRef.current = dir * 0.11
  }

  const resetView = () => {
    yawRef.current = -0.55
    pitchRef.current = 0.32
    velYawRef.current = 0
    setAutoSpin(true)
  }

  return (
    <section
      className="relative overflow-hidden border-t border-white/[0.06]"
      style={{ background: "linear-gradient(180deg, #050508 0%, #080a0f 50%, #050508 100%)" }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-8 pb-6 sm:pt-10 sm:pb-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#00f0ff] border border-[#00f0ff]/25 bg-[#00f0ff]/[0.05] mb-3"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
            Interactive 3D Airframe Inspector
          </span>
          <h2
            className="text-[26px] sm:text-[38px] lg:text-[44px] font-bold text-white leading-tight tracking-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Click &amp; Rotate{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #ffffff, #00f0ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Every Angle
            </span>
          </h2>
          <p className="mt-1.5 text-[13px] sm:text-[14px] text-white/50 max-w-lg mx-auto">
            Click and drag left or right on the blueprint to inspect the airframe, 3-axis gimbal, and rotor geometry in 360°.
          </p>
        </div>

        {/* 3D Blueprint Dotted-Grid Stage */}
        <div
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
          style={{
            backgroundColor: "#141518",
            backgroundImage: "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
            boxShadow: "0 0 50px rgba(0,240,255,0.06), 0 24px 60px rgba(0,0,0,0.7)",
          }}
        >
          {/* Top HUD bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 pt-4 pb-1 relative z-10 pointer-events-none">
            <div
              className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] text-white/65 border border-white/10 bg-black/50 backdrop-blur-sm"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              <MoveHorizontal className="w-3.5 h-3.5 text-[#00f0ff]" />
              DRAG LEFT / RIGHT
            </div>
            <div
              className="px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] text-[#00f0ff]/90 border border-[#00f0ff]/20 bg-black/50 backdrop-blur-sm"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              YAW {String(angles.yaw).padStart(3, "0")}° · PITCH {angles.pitch}°
            </div>
          </div>

          {/* Interactive 3D Canvas */}
          <div className="relative w-full h-[290px] sm:h-[380px]">
            <canvas
              ref={canvasRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className="w-full h-full block touch-none cursor-grab active:cursor-grabbing"
            />
          </div>

          {/* Bottom Interactive Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 py-3.5 border-t border-white/[0.08] bg-black/55 backdrop-blur-md">
            <button
              type="button"
              onClick={() => nudgeRotate(-1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white/80 hover:text-white border border-white/12 hover:border-[#00f0ff]/45 bg-white/[0.04] hover:bg-white/[0.08] transition-all cursor-pointer active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#00f0ff]" />
              Rotate Left
            </button>

            <button
              type="button"
              onClick={() => setAutoSpin((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer active:scale-95"
              style={
                autoSpin
                  ? {
                      background: "linear-gradient(90deg, #00f0ff, #0066ff)",
                      color: "#001a2e",
                      borderColor: "transparent",
                    }
                  : {
                      background: "rgba(255,255,255,0.04)",
                      color: "rgba(255,255,255,0.8)",
                      borderColor: "rgba(255,255,255,0.12)",
                    }
              }
            >
              {autoSpin ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {autoSpin ? "Auto-Spin On" : "Auto-Spin Off"}
            </button>

            <button
              type="button"
              onClick={() => nudgeRotate(1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white/80 hover:text-white border border-white/12 hover:border-[#00f0ff]/45 bg-white/[0.04] hover:bg-white/[0.08] transition-all cursor-pointer active:scale-95"
            >
              Rotate Right
              <RotateCw className="w-3.5 h-3.5 text-[#00f0ff]" />
            </button>

            <button
              type="button"
              onClick={() => setCyanMode((c) => !c)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white/75 hover:text-[#00f0ff] border border-white/12 hover:border-[#00f0ff]/40 bg-white/[0.04] transition-all cursor-pointer active:scale-95"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              {cyanMode ? "Blueprint White" : "AeroPulse Cyan"}
            </button>

            <button
              type="button"
              onClick={resetView}
              aria-label="Reset 3D view"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs text-white/60 hover:text-white border border-white/10 hover:border-white/25 bg-white/[0.03] transition-all cursor-pointer active:scale-95"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DroneBlueprint3D
