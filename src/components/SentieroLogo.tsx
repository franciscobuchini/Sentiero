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
      style={{ width: size, height: size }}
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
  const wordmarkHeight = Math.round(size * 0.82)

  return (
    <div className="inline-flex items-center gap-3">
      <SentieroIsologotipo size={size} />
      <img
        src={isOnDark ? wordmarkLightImg : wordmarkDarkImg}
        alt="Sentiero Viajes"
        style={{ height: wordmarkHeight, width: 'auto' }}
        className="object-contain"
      />
    </div>
  )
}
