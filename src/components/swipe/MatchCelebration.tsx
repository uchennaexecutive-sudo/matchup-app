'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DiscoverProfile } from '@/types'
import { GoldButton } from '@/components/ui/GoldButton'
import { useRouter } from 'next/navigation'

interface MatchCelebrationProps {
  profile: DiscoverProfile
  onClose: () => void
  onMessage: () => void
}

function Particle({ delay, x, y }: { delay: number; x: number; y: number }) {
  return (
    <motion.div
      initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
      animate={{ scale: [0, 1, 0], x, y, opacity: [1, 1, 0] }}
      transition={{ duration: 1.5, delay, ease: 'easeOut' }}
      className="absolute left-1/2 top-1/2 w-2 h-2 rounded-full"
      style={{
        background: Math.random() > 0.5 ? '#D4AF37' : '#F0D060',
        boxShadow: '0 0 6px rgba(212,175,55,0.8)',
      }}
    />
  )
}

export function MatchCelebration({ profile, onClose, onMessage }: MatchCelebrationProps) {
  const router = useRouter()
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowContent(true), 400)
    const t2 = setTimeout(onClose, 8000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onClose])

  const particles = Array.from({ length: 30 }, (_, i) => ({
    delay: i * 0.05,
    x: (Math.random() - 0.5) * 400,
    y: (Math.random() - 0.5) * 600,
  }))

  const myPhoto = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80'
  const theirPhoto = profile.photos?.[0] || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(10,10,0,0.97) 0%, #000 100%)',
      }}
    >
      {/* Particle burst */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <Particle key={i} {...p} />
        ))}
      </div>

      {/* Background glow */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.15) 0%, transparent 60%)',
        }}
      />

      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="flex flex-col items-center gap-8 relative z-10 px-8"
          >
            {/* Match text */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.75rem', letterSpacing: '0.3em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: 8 }}>
                It&apos;s a
              </p>
              <h1 className="text-shimmer" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '4.5rem', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 0.9 }}>
                MATCHUP
              </h1>
            </motion.div>

            {/* Profile photos */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 400, damping: 25 }}
              className="flex items-center gap-0"
            >
              {/* Your photo */}
              <div
                className="relative"
                style={{
                  width: 110, height: 110, borderRadius: '50%', overflow: 'hidden',
                  border: '3px solid #D4AF37',
                  animation: 'ringGlow 2s ease-in-out infinite',
                  boxShadow: '0 0 30px rgba(212,175,55,0.5)',
                  zIndex: 2,
                }}
              >
                <img src={myPhoto} alt="You" className="w-full h-full object-cover" />
              </div>

              {/* Heart */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                style={{
                  zIndex: 3,
                  width: 44, height: 44, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #D4AF37, #F0D060)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 -10px',
                  boxShadow: '0 0 20px rgba(212,175,55,0.7)',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#000">
                  <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                </svg>
              </motion.div>

              {/* Their photo */}
              <div
                className="relative"
                style={{
                  width: 110, height: 110, borderRadius: '50%', overflow: 'hidden',
                  border: '3px solid #D4AF37',
                  animation: 'ringGlow 2s ease-in-out infinite 0.5s',
                  boxShadow: '0 0 30px rgba(212,175,55,0.5)',
                  zIndex: 1,
                }}
              >
                <img src={theirPhoto} alt={profile.name} className="w-full h-full object-cover" />
              </div>
            </motion.div>

            {/* Names */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: '1.2rem', color: 'rgba(247,231,206,0.6)' }}
            >
              You & {profile.name}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col gap-3 w-full max-w-xs"
            >
              <GoldButton
                fullWidth
                size="lg"
                onClick={() => { onMessage(); router.push('/chat') }}
              >
                Send First Message
              </GoldButton>
              <GoldButton
                fullWidth
                size="lg"
                variant="glass"
                onClick={onClose}
              >
                Keep Swiping
              </GoldButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
