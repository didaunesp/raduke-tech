interface RadukeLogoProps {
  className?: string
  title: string
  variant?: "default" | "muted"
}

export function RadukeLogo({ className, title, variant = "default" }: RadukeLogoProps) {
  const textFill = variant === "muted" ? "rgba(17,19,24,0.55)" : "#111318"

  return (
    <svg className={className} viewBox="0 0 1400 360" role="img" aria-label={title}>
      <g transform="translate(70 60)">
        <path
          fill="#1557FF"
          d="M150 0A120 120 0 1 0 150 240c53 0 98-34 114-82l-85-13a55 55 0 1 1 0-50l85-13C248 34 203 0 150 0Z"
        />
        <path fill="#1557FF" d="M168 88 347 72 202 105 365 113 202 129 347 168 168 152Z" />
        <circle cx="150" cy="120" r="25" fill="#16C9D4" />
      </g>
      <text
        x="470"
        y="225"
        fill={textFill}
        fontFamily="'Space Grotesk', sans-serif"
        fontSize="128"
        fontWeight="700"
        letterSpacing="-6"
      >
        raduke
        <tspan fill="#16C9D4">.tech</tspan>
      </text>
    </svg>
  )
}
