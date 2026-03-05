'use client'
import { motion } from 'framer-motion'

export function MatchupLogo({ size = 'md', animate = true }: { size?: 'sm' | 'md' | 'lg'; animate?: boolean }) {
  const sizes = { sm: { text: '1.5rem', icon: 20 }, md: { text: '2.5rem', icon: 28 }, lg: { text: '4rem', icon: 44 } }
  const s = sizes[size]

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Animated M logo mark */}
      <motion.div
        animate={animate ? { rotate: [0, 5, -5, 0] } : {}}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="relative"
        style={{
          width: s.icon * 2.5,
          height: s.icon * 2.5,
          background: 'linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(212,175,55,0.05) 100%)',
          backdropFilter: 'blur(16px)',
          borderRadius: '50%',
          border: '1px solid rgba(212,175,55,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 30px rgba(212,175,55,0.2)',
        }}
      >
        {/* Gold heart */}
        <svg width={s.icon} height={s.icon} viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="logoHeart" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="50%" stopColor="#F0D060" />
              <stop offset="100%" stopColor="#C9A84C" />
            </linearGradient>
          </defs>
          <path
            d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"
            fill="url(#logoHeart)"
          />
        </svg>
        {animate && (
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ boxShadow: ['0 0 0 0 rgba(212,175,55,0)', '0 0 0 12px rgba(212,175,55,0)'] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}
          />
        )}
      </motion.div>

      {/* MATCHUP text */}
      <motion.h1
        className="text-shimmer"
        style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: s.text,
          fontWeight: 300,
          letterSpacing: '0.15em',
          lineHeight: 1,
        }}
      >
        MATCHUP
      </motion.h1>
    </div>
  )
}
