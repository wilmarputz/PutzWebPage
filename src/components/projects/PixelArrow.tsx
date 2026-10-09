type PixelArrowProps = {
  className?: string
}

export function PixelArrow({ className = "" }: PixelArrowProps) {
  return (
    <span className={`pixel-arrow ${className}`} aria-hidden>
      <svg
        width="28"
        height="16"
        viewBox="0 0 28 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="0" y="6" width="16" height="4" fill="currentColor" />
        <rect x="14" y="2" width="4" height="4" fill="currentColor" />
        <rect x="14" y="10" width="4" height="4" fill="currentColor" />
        <rect x="18" y="0" width="4" height="4" fill="currentColor" />
        <rect x="18" y="12" width="4" height="4" fill="currentColor" />
        <rect x="22" y="4" width="4" height="8" fill="currentColor" />
        <rect x="24" y="6" width="4" height="4" fill="currentColor" />
      </svg>
    </span>
  )
}
