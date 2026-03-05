'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { DiscoverProfile } from '@/types'
import { HeartButton, PassButton } from '@/components/ui/GlassIcon'

interface ProfileExpandedModalProps {
  profile: DiscoverProfile
  onClose: () => void
  onLike: () => void
  onPass: () => void
}

export function ProfileExpandedModal({ profile, onClose, onLike, onPass }: ProfileExpandedModalProps) {
  const [photoIndex, setPhotoIndex] = useState(0)

  const photos = profile.photos?.length > 0 ? profile.photos :
    ['https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80']

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 35 }}
        onClick={e => e.stopPropagation()}
        className="absolute bottom-0 left-0 right-0 overflow-y-auto no-scrollbar"
        style={{
          maxHeight: '92dvh',
          background: '#0A0A0A',
          borderRadius: '24px 24px 0 0',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {/* Photos */}
        <div className="relative" style={{ height: 420 }}>
          <img
            src={photos[photoIndex]}
            alt={profile.name}
            className="w-full h-full object-cover"
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, #0A0A0A 100%)' }} />

          {/* Photo dots */}
          {photos.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
              {photos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPhotoIndex(i)}
                  style={{
                    width: i === photoIndex ? 20 : 6, height: 6, borderRadius: 3,
                    background: i === photoIndex ? '#D4AF37' : 'rgba(255,255,255,0.4)',
                    border: 'none', cursor: 'pointer', transition: 'all 0.2s ease',
                  }}
                />
              ))}
            </div>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 16, right: 16,
              width: 36, height: 36, borderRadius: '50%',
              background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#F7E7CE', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 pb-32">
          <div className="flex items-end gap-3 mb-3">
            <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.5rem', fontWeight: 400, color: '#F7E7CE', lineHeight: 1 }}>
              {profile.name}
            </h2>
            <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.8rem', fontWeight: 300, color: 'rgba(247,231,206,0.6)', marginBottom: 4 }}>
              {profile.age}
            </span>
          </div>

          <div className="flex items-center gap-1.5 mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            <span style={{ color: 'rgba(247,231,206,0.5)', fontFamily: 'var(--font-montserrat)', fontSize: '0.85rem' }}>{profile.location}</span>
          </div>

          {profile.bio && (
            <div className="mb-6">
              <div style={{ width: 30, height: 1, background: 'rgba(212,175,55,0.4)', marginBottom: 12 }} />
              <p style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: '1.15rem', color: 'rgba(247,231,206,0.7)', lineHeight: 1.7 }}>
                &ldquo;{profile.bio}&rdquo;
              </p>
            </div>
          )}

          {profile.interests && profile.interests.length > 0 && (
            <div>
              <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.15em', color: 'rgba(247,231,206,0.4)', textTransform: 'uppercase', marginBottom: 12 }}>
                Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map(i => (
                  <span
                    key={i}
                    style={{
                      padding: '8px 16px', borderRadius: 9999,
                      background: 'rgba(212,175,55,0.1)',
                      border: '1px solid rgba(212,175,55,0.25)',
                      color: '#D4AF37',
                      fontFamily: 'var(--font-montserrat)', fontSize: '0.8rem',
                    }}
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Fixed action buttons */}
        <div
          className="fixed bottom-0 left-0 right-0 flex justify-center gap-8 py-6"
          style={{
            background: 'linear-gradient(to top, rgba(10,10,10,1) 60%, transparent)',
            paddingBottom: 'max(24px, env(safe-area-inset-bottom))',
          }}
        >
          <PassButton onClick={onPass} size={28} />
          <HeartButton onClick={onLike} size={34} />
        </div>
      </motion.div>
    </motion.div>
  )
}
