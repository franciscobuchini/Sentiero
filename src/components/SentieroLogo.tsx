import isologoImg from '../assets/sentiero-isologo.png'
import wordmarkDarkImg from '../assets/sentiero-wordmark.png'
import wordmarkLightImg from '../assets/sentiero-wordmark-light.png'

interface IsologotipoProps {
  size?: number
  className?: string
}

export function SentieroIsologotipo({
  size = 48,
  className = '',
}: IsologotipoProps) {
  return (
    <img
      src={isologoImg}
      alt="Sentiero Viajes"
      width={size}
      height={size}
      style={className ? undefined : { width: size, height: size }}
      className={`object-contain ${className}`}
    />
  )
}

interface LockupProps {
  variant?: 'dark' | 'light'
  size?: number
}

export function SentieroLockup({
  variant = 'dark',
  size = 44,
}: LockupProps) {
  const isOnDark = variant === 'light'

  return (
    <div className="inline-flex max-w-full items-center gap-2.5 sm:gap-3">
      <SentieroIsologotipo
        size={size}
        className="h-9 w-9 shrink-0 sm:h-11 sm:w-11"
      />
      <img
        src={isOnDark ? wordmarkLightImg : wordmarkDarkImg}
        alt="Sentiero Viajes"
        className="h-7 w-auto max-w-[140px] object-contain sm:h-9 sm:max-w-none"
      />
    </div>
  )
}
