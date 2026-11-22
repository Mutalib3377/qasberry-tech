// components/marketing/brand-logo.tsx
// The Qasberrytech logo. On robotics-theme pages (`themed`) it swaps to
// /logo-dark.png in dark mode: the same artwork with the navy "Qasberry"
// lettering recoloured light, so the full-colour icon and purple "tech" stay
// intact (a CSS invert/brightness filter would flatten the icon to white).
// The swap uses the `dark:` variant, which only fires inside .rx-root.

import Image from 'next/image'

export function BrandLogo({
  themed = false,
  width,
  height,
  className = '',
  priority = false,
}: {
  themed?: boolean
  width: number
  height: number
  className?: string
  priority?: boolean
}) {
  const alt = 'Qasberrytech logo'
  return (
    <>
      <Image
        src="/logo.png"
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={`${className} ${themed ? 'dark:hidden' : ''}`}
      />
      {themed && (
        <Image
          src="/logo-dark.png"
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          className={`${className} hidden dark:block`}
        />
      )}
    </>
  )
}
