'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { GoldButton } from '@/components/ui/GoldButton'

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const DEMO_USER = {
    name: 'Your Name',
    age: 28,
    location: 'New York, NY',
    bio: 'Adventure seeker, art lover, and coffee connoisseur.',
    photos: ['https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80'],
    interests: ['Travel', 'Art', 'Wine', 'Photography', 'Fitness'],
    email: 'you@matchup.com',
  }

  useEffect(() => {
    const loadProfile = async () => {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      if (!authUser) { router.replace('/login'); return }

      const { data: userData } = await supabase.from('users').select('*').eq('id', authUser.id).single()
      const { data: profileData } = await supabase.from('profiles').select('*').eq('user_id', authUser.id).single()

      setUser(userData || { ...DEMO_USER, email: authUser.email })
      setProfile(profileData)
      setLoading(false)
    }
    loadProfile()
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.replace('/login')
  }

  const displayUser = user || DEMO_USER
  const photos = profile?.photos || displayUser.photos || []
  const interests = profile?.interests || displayUser.interests || []

  if (loading) {
    return (
      <div className="page-bg flex items-center justify-center min-h-screen">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
            <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
          </svg>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="page-bg min-h-screen">
      {/* Header */}
      <div className="relative">
        {/* Hero photo */}
        <div style={{ height: 320, position: 'relative', overflow: 'hidden' }}>
          {photos[0] ? (
            <img src={photos[0]} alt={displayUser.name} className="w-full h-full object-cover" />
          ) : (
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, rgba(212,175,55,0.1), rgba(0,0,0,0.8))' }} />
          )}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, #000 100%)' }} />

          {/* Edit button */}
          <div className="absolute top-14 right-4">
            <motion.button
              whileTap={{ scale: 0.92 }}
              style={{
                width: 40, height: 40, borderRadius: '50%',
                background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(247,231,206,0.8)" strokeWidth="1.5" strokeLinecap="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Profile info */}
        <div className="px-6 pb-4" style={{ marginTop: -20 }}>
          <div className="flex items-end justify-between mb-4">
            <div>
              <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.5rem', fontWeight: 300, color: '#F7E7CE', lineHeight: 1 }}>
                {displayUser.name}
              </h1>
              <div className="flex items-center gap-1.5 mt-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <span style={{ color: 'rgba(247,231,206,0.5)', fontFamily: 'var(--font-montserrat)', fontSize: '0.8rem' }}>
                  {displayUser.location || 'Location not set'}
                </span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', color: 'rgba(247,231,206,0.6)', fontWeight: 300 }}>{displayUser.age}</p>
            </div>
          </div>

          {/* Profile completeness */}
          <div className="glass rounded-glass p-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'rgba(247,231,206,0.6)', textTransform: 'uppercase' }}>Profile Strength</span>
              <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.75rem', color: '#D4AF37', fontWeight: 600 }}>72%</span>
            </div>
            <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '72%' }}
                transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                style={{ height: '100%', background: 'linear-gradient(90deg, #D4AF37, #F0D060)' }}
              />
            </div>
            <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.72rem', color: 'rgba(247,231,206,0.35)', marginTop: 8 }}>Add a video to boost your profile by 28%</p>
          </div>
        </div>
      </div>

      {/* Photos grid */}
      {photos.length > 1 && (
        <div className="px-6 mb-6">
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.15em', color: 'rgba(247,231,206,0.4)', textTransform: 'uppercase', marginBottom: 12 }}>Photos</p>
          <div className="grid grid-cols-3 gap-2">
            {photos.map((photo: string, i: number) => (
              <div key={i} style={{ aspectRatio: '3/4', borderRadius: 12, overflow: 'hidden' }}>
                <img src={photo} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bio */}
      {displayUser.bio && (
        <div className="px-6 mb-6">
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.15em', color: 'rgba(247,231,206,0.4)', textTransform: 'uppercase', marginBottom: 12 }}>About</p>
          <p style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: '1.15rem', color: 'rgba(247,231,206,0.7)', lineHeight: 1.7 }}>
            &ldquo;{displayUser.bio}&rdquo;
          </p>
        </div>
      )}

      {/* Interests */}
      {interests.length > 0 && (
        <div className="px-6 mb-6">
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.15em', color: 'rgba(247,231,206,0.4)', textTransform: 'uppercase', marginBottom: 12 }}>Interests</p>
          <div className="flex flex-wrap gap-2">
            {interests.map((interest: string) => (
              <span key={interest} style={{ padding: '8px 16px', borderRadius: 9999, background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)', color: '#D4AF37', fontFamily: 'var(--font-montserrat)', fontSize: '0.8rem' }}>
                {interest}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Premium teaser */}
      <div className="px-6 mb-6">
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(212,175,55,0.12) 0%, rgba(212,175,55,0.04) 100%)',
            border: '1px solid rgba(212,175,55,0.3)',
            borderRadius: 16,
            padding: 20,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'linear', repeatDelay: 2 }}
            style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.1), transparent)',
            }}
          />
          <div className="flex items-start justify-between mb-3">
            <div>
              <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.15em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: 4 }}>MATCHUP Premium</p>
              <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.5rem', fontWeight: 300, color: '#F7E7CE' }}>Unlock Elite Access</h3>
            </div>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <defs><linearGradient id="crownGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#D4AF37" /><stop offset="100%" stopColor="#F0D060" /></linearGradient></defs>
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="url(#crownGrad)" />
            </svg>
          </div>
          <ul className="space-y-2 mb-4">
            {['See who liked you', 'Unlimited swipes', 'Exclusive events access', 'Priority matching'].map(f => (
              <li key={f} className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
                <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.82rem', color: 'rgba(247,231,206,0.7)' }}>{f}</span>
              </li>
            ))}
          </ul>
          <GoldButton fullWidth size="md">Upgrade — from $29/mo</GoldButton>
        </div>
      </div>

      {/* Settings / Logout */}
      <div className="px-6 mb-24 space-y-3">
        {[
          { label: 'Edit Profile', icon: 'edit' },
          { label: 'Preferences', icon: 'settings' },
          { label: 'Privacy & Safety', icon: 'shield' },
          { label: 'Help & Support', icon: 'help' },
        ].map(item => (
          <motion.button
            key={item.label}
            whileTap={{ background: 'rgba(255,255,255,0.08)' }}
            className="w-full flex items-center justify-between px-4 py-4 rounded-glass"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer' }}
          >
            <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.9rem', color: 'rgba(247,231,206,0.7)' }}>{item.label}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(247,231,206,0.3)" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
          </motion.button>
        ))}

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="w-full py-4 rounded-glass text-center"
          style={{ background: 'rgba(255,60,60,0.06)', border: '1px solid rgba(255,60,60,0.15)', cursor: 'pointer', fontFamily: 'var(--font-montserrat)', fontSize: '0.9rem', color: 'rgba(255,100,100,0.7)' }}
        >
          Sign Out
        </motion.button>
      </div>
    </div>
  )
}
