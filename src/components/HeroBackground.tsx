import { useMemo } from "react"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { useViewportWidth } from "@/hooks/useViewportWidth"

function rnd(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

interface LineSegment {
  key: string
  style: React.CSSProperties
  animated?: boolean
}

function buildLine(
  key: string,
  x: number,
  y: number,
  length: number,
  thickness: number,
  angle: number,
  opacity: number,
  colorA: string,
  colorB: string,
): LineSegment {
  return {
    key,
    style: {
      position: "absolute",
      left: x,
      top: y,
      width: length,
      height: thickness,
      background: `linear-gradient(90deg, transparent, ${colorA} 35%, ${colorB} 65%, transparent)`,
      opacity,
      transform: `rotate(${angle}deg)`,
      transformOrigin: "center center",
      borderRadius: thickness,
    },
  }
}

function buildFlowLine(
  key: string,
  x: number,
  y: number,
  length: number,
  thickness: number,
  angle: number,
  opacity: number,
  color: string,
): LineSegment {
  return {
    key,
    animated: true,
    style: {
      position: "absolute",
      left: x,
      top: y,
      width: length,
      height: thickness,
      backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 26px, transparent 26px 64px)`,
      backgroundSize: "64px 100%",
      opacity,
      transform: `rotate(${angle}deg)`,
      transformOrigin: "center center",
      borderRadius: thickness,
    },
  }
}

function getLines(viewportWidth: number, isMobile: boolean): LineSegment[] {
  const W = viewportWidth + 80
  const H = isMobile ? 480 : 560
  const segs: LineSegment[] = []
  const count = isMobile ? 11 : 18

  for (let i = 0; i < count; i++) {
    const s = i * 17 + 3
    const y = H * ((i + 0.5) / count) + (rnd(s) - 0.5) * 26
    const length = W * (0.25 + rnd(s + 1) * 0.65)
    const x = rnd(s + 2) * (W - length)
    const thickness = 1 + rnd(s + 3) * 2.6
    const angle = (rnd(s + 4) - 0.5) * 5
    const opacity = 0.08 + rnd(s + 5) * 0.22
    const useCyan = rnd(s + 6) > 0.5
    const colorA = useCyan ? "rgba(22,201,212,0.9)" : "rgba(21,87,255,0.9)"
    const colorB = useCyan ? "rgba(21,87,255,0.9)" : "rgba(22,201,212,0.9)"
    segs.push(buildLine(`line-${i}`, x, y, length, thickness, angle, opacity, colorA, colorB))
  }

  const accents = isMobile ? 2 : 3
  for (let i = 0; i < accents; i++) {
    const s = i * 41 + 101
    const y = H * (0.2 + (i / accents) * 0.55) + rnd(s) * 20
    const length = W * (0.5 + rnd(s + 1) * 0.4)
    const x = rnd(s + 2) * (W - length) * 0.5
    const thickness = 2 + rnd(s + 3) * 1.5
    const angle = (rnd(s + 4) - 0.5) * 3
    const color = i % 2 === 0 ? "rgba(21,87,255,0.55)" : "rgba(22,201,212,0.55)"
    segs.push(buildFlowLine(`accent-${i}`, x, y, length, thickness, angle, 0.55, color))
  }

  return segs
}

export function HeroBackground() {
  const viewportWidth = useViewportWidth()
  const reducedMotion = useReducedMotion()
  const isMobile = viewportWidth < 768

  const lines = useMemo(() => getLines(viewportWidth, isMobile), [viewportWidth, isMobile])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute top-[10%] -right-[12%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(ellipse,rgba(21,87,255,0.22),rgba(21,87,255,0.08)_45%,transparent_70%)] blur-3xl" />
      <div className="absolute top-[25%] -right-[5%] h-[50%] w-[35%] rounded-full bg-[radial-gradient(ellipse,rgba(22,201,212,0.16),transparent_65%)] blur-3xl" />
      <div className="absolute -top-[15%] -left-[10%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(ellipse,rgba(21,87,255,0.08),transparent_65%)] blur-3xl" />
      <div className="absolute -bottom-[25%] left-[20%] h-[65%] w-[60%] rounded-full bg-[radial-gradient(ellipse,rgba(21,87,255,0.07),transparent_65%)] blur-3xl" />
      {lines.map((seg) => (
        <div
          key={seg.key}
          style={seg.style}
          className={seg.animated && !reducedMotion ? "animate-dash-flow" : undefined}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_30%,rgba(255,255,255,0.9)_100%)]" />
    </div>
  )
}
