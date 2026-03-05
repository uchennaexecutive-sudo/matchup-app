'use client'
import { useState } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { DiscoverProfile } from '@/types'

interface SwipeCardProps {
  profile: DiscoverProfile
  onSwipe: (direction: 'like' | 'pass') => void
  onExpand: () => void
  isTop: boolean
  index: number
}

export function SwipeCard({ profile, onSwipe, onExpand, isTop, index }: SwipeCardProps) {
  const [currentPhoto, setCurrentPhoto] = useState(0)
  const [dragLike, setDragLike] = useState<boolean | null>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotate = useTransform(x, [-300, 0, 300], [-20, 0, 20])
  const likeOpacity = useTransform(x, [20, 120], [0, 1])
  const passOpacity = useTransform(x, [-120, -20], [1, 0])

  const photoUrl = profile.photos?.[currentPhoto] ||
    `https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80`

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    const threshold = 120
    if (info.offset.x > threshold) {
      animate(x, 600, { duration: 0.3 })
      setTimeout(() => onSwipe('like'), 200)
    } else if (info.offset.x < -threshold) {
      animate(x, -600, { duration: 0.3 })
      setTimeout(() => onSwipe('pass'), 200)
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 30 })
      setDragLike(null)
    }
  }

  const cardScale = 1 - index * 0.04
  const cardY = index * 12

  if (!isTop) {
    return (
      <div
        className="absolute inset-0 rounded-card overflow-hidden"
        style={{
          transform: `scale(${cardScale}) translateY(${cardY}px)`,
          zIndex: 10 - index,
          transition: 'all 0.3s ease',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="w-full h-full" style={{ background: 'linear-gradient(135deg, rgba(212,175,55,0.05), rgba(0,0,0,0.5))' }} />
      </div>
    )
  }

  return (
    <motion.div
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      style={{ x, y, rotate, zIndex: 20, touchAction: 'none' }}
      drag={isTop}
      dragConstraints={{ top: -100, bottom: 100, left: -400, right: 400 }}
      dragElastic={0.15}
      onDragEnd={handleDragEnd}
      onDrag={(_, info) => {
        if (info.offset.x > 20) setDragLike(true)
        else if (info.offset.x < -20) setDragLike(false)
        else setDragLike(null)
      }}
      whileTap={{ scale: 0.99 }}
    >
      {/* Card */}
      <div className="w-full h-full rounded-card overflow-hidden relative" style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 10px 30px rgba(0,0,0,0.5)' }}>
        {/* Photo */}
        <img
          src={photoUrl}
          alt={profile.name}
          className="w-full h-full object-cover"
          style={{ userSelect: 'none', pointerEvents: 'none' }}
        />

        {/* Photo indicators */}
        {profile.photos && profile.photos.length > 1 && (
          <div className="absolute top-4 left-4 right-4 flex gap-1">
            {profile.photos.map((_, i) => (
              <div
                key={i}
                className="flex-1"
                style={{ height: 2, borderRadius: 1, background: i === currentPhoto ? 'rgba(247,231,206,0.9)' : 'rgba(247,231,206,0.3)' }}
              />
            ))}
          </div>
        )}

        {/* Left/right tap zones for photo navigation */}
        <div
          className="absolute inset-y-0 left-0 w-1/2 z-10"
          onClick={() => setCurrentPhoto(p => Math.max(0, p - 1))}
          style={{ cursor: 'default' }}
        />
        <div
          className="absolute inset-y-0 right-0 w-1/2 z-10"
          onClick={() => {
            if (profile.photos && currentPhoto < profile.photos.length - 1) {
              setCurrentPhoto(p => p + 1)
            } else {
              onExpand()
            }
          }}
          style={{ cursor: 'default' }}
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.9) 100%)' }}
        />

        {/* LIKE indicator */}
        <motion.div
          style={{ opacity: likeOpacity }}
          className="absolute top-16 left-6 z-30"
        >
          <div style={{
            border: '2px solid #D4AF37',
            borderRadius: 8,
            padding: '8px 20px',
            transform: 'rotate(-15deg)',
            boxShadow: '0 0 20px rgba(212,175,55,0.4)',
          }}>
            <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', fontWeight: 700, color: '#D4AF37', letterSpacing: '0.1em' }}>LIKE</span>
          </div>
        </motion.div>

        {/* PASS indicator */}
        <motion.div
          style={{ opacity: passOpacity }}
          className="absolute top-16 right-6 z-30"
        >
          <div style={{
            border: '2px solid rgba(247,231,206,0.6)',
            borderRadius: 8,
            padding: '8px 20px',
            transform: 'rotate(15deg)',
          }}>
            <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', fontWeight: 700, color: 'rgba(247,231,206,0.7)', letterSpacing: '0.1em' }}>NOPE</span>
          </div>
        </motion.div>

        {/* Profile info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-20" onClick={onExpand}>
          <motion.div initial={false}>
            <div className="flex items-end gap-3 mb-2">
              <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.2rem', fontWeight: 400, color: '#F7E7CE', lineHeight: 1 }}>
                {profile.name}
              </h2>
              <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.6rem', fontWeight: 300, color: 'rgba(247,231,206,0.7)', lineHeight: 1, marginBottom: 2 }}>
                {profile.age}
              </span>
            </div>

            <div className="flex items-center gap-1.5 mb-3">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(212,175,55,0.7)" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              <span style={{ color: 'rgba(247,231,206,0.6)', fontFamily: 'var(--font-montserrat)', fontSize: '0.8rem' }}>
                {profile.location}
              </span>
            </div>

            {profile.interests && profile.interests.length > 0 && (
              <div className="flex gap-2 flex-wrap">
                {profile.interests.slice(0, 3).map(interest => (
                  <span
                    key={interest}
                    style={{
                      padding: '4px 12px',
                      borderRadius: 9999,
                      background: 'rgba(212,175,55,0.15)',
                      border: '1px solid rgba(212,175,55,0.3)',
                      color: '#D4AF37',
                      fontFamily: 'var(--font-montserrat)',
                      fontSize: '0.72rem',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
