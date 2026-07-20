interface RadukeSymbolProps {
  className?: string
  title?: string
  style?: React.CSSProperties
}

export function RadukeSymbol({ className, title, style }: RadukeSymbolProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 360 240"
      role="img"
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path
        fill="#1557FF"
        d="M120 0A120 120 0 1 0 120 240c53 0 98-34 114-82l-85-13a55 55 0 1 1 0-50l85-13C218 34 173 0 120 0Z"
      />
      <path fill="#1557FF" d="m138 88 179-16-145 33 163 8-163 16 145 39-179-16Z" />
      <circle cx="120" cy="120" r="25" fill="#16C9D4" />
    </svg>
  )
}
