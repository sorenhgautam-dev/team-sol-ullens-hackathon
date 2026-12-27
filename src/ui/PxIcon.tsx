/**
 * Pixel icons from pixelarticons (MIT), drawn as a CSS mask so they take the text colour.
 * Only the icons listed here are bundled.
 */
import coin from 'pixelarticons/svg/money.svg'
import wallet from 'pixelarticons/svg/wallet.svg'
import message from 'pixelarticons/svg/message.svg'
import shield from 'pixelarticons/svg/shield.svg'
import lock from 'pixelarticons/svg/lock.svg'
import check from 'pixelarticons/svg/check.svg'
import user from 'pixelarticons/svg/user.svg'
import card from 'pixelarticons/svg/credit-card.svg'
import play from 'pixelarticons/svg/play.svg'
import settings from 'pixelarticons/svg/sliders.svg'
import pencil from 'pixelarticons/svg/pencil.svg'
import pin from 'pixelarticons/svg/map-pin.svg'
import qr from 'pixelarticons/svg/qr-code.svg'
import trend from 'pixelarticons/svg/trending-up.svg'
import phone from 'pixelarticons/svg/smartphone.svg'
import coins from 'pixelarticons/svg/coins.svg'
import chevronRight from 'pixelarticons/svg/chevron-right.svg'
import chevronLeft from 'pixelarticons/svg/chevron-left.svg'
import calculator from 'pixelarticons/svg/calculator.svg'

export const ICONS = { coin, wallet, message, shield, lock, check, user, card, play, settings, pencil, pin, qr, trend, phone, coins, chevronRight, chevronLeft, calculator }
export type IconName = keyof typeof ICONS

/** 24-unit grid icons; size should be a multiple of 12 so the pixels stay whole. */
export function PxIcon({ name, size = 24, className = '', label }: { name: IconName; size?: 12 | 24 | 36 | 48; className?: string; label?: string }) {
  const url = `url("${ICONS[name]}")`
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block shrink-0 bg-current align-middle ${className}`}
      style={{ width: size, height: size, WebkitMaskImage: url, maskImage: url, WebkitMaskSize: '100% 100%', maskSize: '100% 100%', imageRendering: 'pixelated' }}
    />
  )
}
