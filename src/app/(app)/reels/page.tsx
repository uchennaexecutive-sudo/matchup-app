'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { HeartButton } from '@/components/ui/GlassIcon'

const DEMO_REELS = [
  {
    id: '1',
    videoSrc: null,
    thumbnail: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
    name: 'Sophia', age: 28, location: 'New York, NY',
    bio: 'Art lover & world traveler 🌍',
    likes: 248,
  },
  {
    id: '2',
    videoSrc: null,
    thumbnail: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
    name: 'Camille', age: 29, location: 'Monaco',
    bio: 'Yacht captain & sommelier 🍷',
    likes: 182,
  },
  {
    id: '3',
    videoSrc: null,
    thumbnail: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
    name: 'Isabella', age: 26, location: 'Milan, Italy',
    bio: 'Fashion designer • Opera lover 🎭',
    likes: 315,
  },
  {
    id: '4',
    videoSrc: null,
    thumbnail: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80',
    name: 'Alexandre', age: 32, location: 'Paris, France',
    bio: 'Chef & entrepreneur 🎸',
    likes: 201,
  },
]

export default function ReelsPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [likedReels, setLikedReels] = useState<Set<string>>(new Set())
  const [showLikeAnim, setShowLikeAnim] = useState(false)

  const reel = DEMO_REELS[currentIndex]

  const goNext = () => {
    if (currentIndex < DEMO_REELS.length - 1) {
      setCurrentIndex(i => i + 1)
    }
  }

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1)
    }
  }

  const handleLike = () => {
    setLikedReels(prev => {
      const next = new Set(prev)
      if (next.has(reel.id)) next.delete(reel.id)
      else next.add(reel.id)
      return next
    })
    setShowLikeAnim(true)
    setTimeout(() => setShowLikeAnim(false), 1000)
  }

  const handleDoubleTap = () => {
    if (!likedReels.has(reel.id)) {
      handleLike()
    }
  }

  const dragY = useMotionValue(0)
  const backgroundOpacity = useTransform(dragY, [-200, 0, 200], [0.5, 1, 0.5])

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      {/* Reels container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={reel.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-full"
          drag="y"
          dragConstraints={{ top: -100, bottom: 100 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.y < -80) goNext()
            else if (info.offset.y > 80) goPrev()
          }}
          onDoubleClick={handleDoubleTap}
          style={{ y: dragY }}
        >
          {/* Background photo/video */}
          <img
            src={reel.thumbnail}
            alt={reel.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ userSelect: 'none' }}
          />

          {/* Gradient overlays */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, transparent 30%, transparent 50%, rgba(0,0,0,0.7) 80%, rgba(0,0,0,0.95) 100%)' }} />

          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 px-6 pt-16 pb-4 flex items-center justify-between">
            <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.5rem', fontWeight: 300, color: '#F7E7CE' }}>Reels</h1>
            <div className="flex items-center gap-1.5">
              {DEMO_REELS.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: i === currentIndex ? 20 : 6,
                    height: 3,
                    borderRadius: 2,
                    background: i === currentIndex ? '#D4AF37' : 'rgba(255,255,255,0.3)',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Double tap heart animation */}
          <AnimatePresence>
            {showLikeAnim && (
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: [0, 1.4, 1.2] }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <svg width="100" height="100" viewBox="0 0 24 24">
                  <defs>
                    <linearGradient id="tapHeart" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D4AF37" />
                      <stop offset="100%" stopColor="#F0D060" />
                    </linearGradient>
                  </defs>
                  <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" fill="url(#tapHeart)" />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Right side actions */}
          <div className="absolute right-4 bottom-32 flex flex-col items-center gap-5">
            {/* Like */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleLike}
              className="flex flex-col items-center gap-1"
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: likedReels.has(reel.id) ? 'rgba(212,175,55,0.2)' : 'rgba(0,0,0,0.4)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill={likedReels.has(reel.id) ? '#D4AF37' : 'none'} stroke={likedReels.has(reel.id) ? '#D4AF37' : 'rgba(247,231,206,0.8)'} strokeWidth="1.5">
                  <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', color: 'rgba(247,231,206,0.7)', fontWeight: 500 }}>
                {reel.likes + (likedReels.has(reel.id) ? 1 : 0)}
              </span>
            </motion.button>

            {/* Comment */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              className="flex flex-col items-center gap-1"
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(247,231,206,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', color: 'rgba(247,231,206,0.7)', fontWeight: 500 }}>Chat</span>
            </motion.button>

            {/* Share */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              className="flex flex-col items-center gap-1"
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(247,231,206,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', color: 'rgba(247,231,206,0.7)', fontWeight: 500 }}>Share</span>
            </motion.button>

            {/* Avatar */}
            <div style={{ width: 48, height: 48, borderRadius: '50%', overflow: 'hidden', border: '2px solid #D4AF37', boxShadow: '0 0 12px rgba(212,175,55,0.4)' }}>
              <img src={reel.thumbnail} alt={reel.name} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Bottom user info */}
          <div className="absolute bottom-24 left-4 right-16">
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.8rem', fontWeight: 400, color: '#F7E7CE', lineHeight: 1, marginBottom: 4 }}>
                {reel.name}, {reel.age}
              </h2>
              <div className="flex items-center gap-1.5 mb-3">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(212,175,55,0.7)" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <span style={{ color: 'rgba(247,231,206,0.6)', fontFamily: 'var(--font-montserrat)', fontSize: '0.8rem' }}>{reel.location}</span>
              </div>
              <p style={{ color: 'rgba(247,231,206,0.75)', fontFamily: 'var(--font-montserrat)', fontSize: '0.9rem' }}>
                {reel.bio}
              </p>
            </motion.div>
          </div>

          {/* Swipe hint */}
          <div className="absolute bottom-20 left-0 right-0 flex justify-center pointer-events-none">
            <motion.div
              animate={{ y: [0, -4, 0], opacity: [0.3, 0.6, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
              style={{ color: 'rgba(247,231,206,0.3)', fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.1em' }}
            >
              Swipe up for next
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
