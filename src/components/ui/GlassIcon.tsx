'use client'
import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface GlassIconProps {
  icon: LucideIcon
  size?: number
  color?: string
  glow?: boolean
  pulse?: boolean
  className?: string
  onClick?: () => void
}

export function GlassIcon({
  icon: Icon,
  size = 24,
  color = 'rgba(247,231,206,0.9)',
  glow = false,
  pulse = false,
  className = '',
  onClick,
}: GlassIconProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      className={`relative tap-target rounded-full glass flex items-center justify-center transition-all duration-200 ${glow ? 'gold-glow-sm' : ''} ${pulse ? 'animate-[goldPulse_2s_ease-in-out_infinite]' : ''} ${className}`}
      style={{
        width: size * 2,
        height: size * 2,
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {glow && (
        <div
          className="absolute inset-0 rounded-full opacity-30"
          style={{
            background: `radial-gradient(circle, ${color}30 0%, transparent 70%)`,
          }}
        />
      )}
      <Icon size={size} style={{ color }} strokeWidth={1.5} />
    </motion.button>
  )
}

// Liquid Glass action buttons for swipe screen
export function HeartButton({ onClick, size = 28 }: { onClick?: () => void; size?: number }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(212,175,55,0.6)' }}
      onClick={onClick}
      className="relative flex items-center justify-center rounded-full"
      style={{
        width: size * 2.4,
        height: size * 2.4,
        background: 'linear-gradient(135deg, rgba(212,175,55,0.2) 0%, rgba(212,175,55,0.08) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(212,175,55,0.4)',
        boxShadow: '0 0 20px rgba(212,175,55,0.2), inset 0 1px 0 rgba(212,175,55,0.3)',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="50%" stopColor="#F0D060" />
            <stop offset="100%" stopColor="#C9A84C" />
          </linearGradient>
        </defs>
        <path
          d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"
          fill="url(#heartGrad)"
        />
      </svg>
    </motion.button>
  )
}

export function PassButton({ onClick, size = 24 }: { onClick?: () => void; size?: number }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.08, boxShadow: '0 0 20px rgba(255,255,255,0.15)' }}
      onClick={onClick}
      className="relative flex items-center justify-center rounded-full"
      style={{
        width: size * 2.4,
        height: size * 2.4,
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.15)',
        boxShadow: '0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="rgba(247,231,206,0.7)" strokeWidth={2} strokeLinecap="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </motion.button>
  )
}

export function StarButton({ onClick, size = 22 }: { onClick?: () => void; size?: number }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.08, boxShadow: '0 0 25px rgba(212,175,55,0.4)' }}
      onClick={onClick}
      className="relative flex items-center justify-center rounded-full"
      style={{
        width: size * 2,
        height: size * 2,
        background: 'linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(212,175,55,0.05) 100%)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(212,175,55,0.25)',
        boxShadow: '0 0 15px rgba(212,175,55,0.15)',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#F0D060" />
          </linearGradient>
        </defs>
        <polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill="url(#starGrad)"
          opacity="0.9"
        />
      </svg>
    </motion.button>
  )
}
