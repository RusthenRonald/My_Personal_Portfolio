import { type IconType } from 'react-icons'
import useIsDark from '../../hooks/useIsDark'
import { brandColor } from '../../lib/brandColors'

interface BrandIconProps {
  icon:       IconType
  /** Tech name, used to look the brand colour up. */
  name:       string
  size?:      number
  className?: string
}

/**
 * A stack icon painted in its brand colour. Falls back to the inherited text
 * colour for anything without a known brand (generic or non-product icons).
 */
export default function BrandIcon({ icon: Icon, name, size, className }: BrandIconProps) {
  const isDark = useIsDark()
  const color  = brandColor(name, isDark)

  return (
    <Icon
      size={size}
      className={className}
      style={color ? { color } : undefined}
      aria-hidden="true"
    />
  )
}
