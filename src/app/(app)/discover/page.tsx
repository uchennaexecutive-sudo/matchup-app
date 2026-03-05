'use client'
import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { SwipeCard } from '@/components/swipe/SwipeCard'
import { HeartButton, PassButton, StarButton } from '@/components/ui/GlassIcon'
import { MatchCelebration } from '@/components/swipe/MatchCelebration'
import { ProfileExpandedModal } from '@/components/swipe/ProfileExpandedModal'
import { DiscoverProfile, Match } from '@/types'

// Demo profiles for when DB is empty
const DEMO_PROFILES: DiscoverProfile[] = [
  { id: 'demo1', name: 'Sophia', age: 28, gender: 'Woman', location: 'New York, NY', bio: 'Art collector, avid traveler, and lover of fine wine. Looking for someone who appreciates the finer things in life.', photos: ['https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80'], interests: ['Art', 'Travel', 'Wine', 'Photography'] },
  { id: 'demo2', name: 'Alexandre', age: 32, gender: 'Man', location: 'Paris, France', bio: 'Entrepreneur, chef-in-training, and weekend sailor. Life is too short for mediocre experiences.', photos: ['https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80'], interests: ['Sailing', 'Cooking', 'Entrepreneurship', 'Film'] },
  { id: 'demo3', name: 'Isabella', age: 26, gender: 'Woman', location: 'Milan, Italy', bio: 'Fashion designer with a passion for architecture and classic cinema. Seeking genuine connection.', photos: ['https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80'], interests: ['Fashion', 'Architecture', 'Film', 'Opera'] },
  { id: 'demo4', name: 'Elian', age: 30, gender: 'Man', location: 'London, UK', bio: 'Venture capitalist by day, jazz musician by night. Let\'s explore the city together.', photos: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80'], interests: ['Music', 'Entrepreneurship', 'Theater', 'Golf'] },
  { id: 'demo5', name: 'Camille', age: 29, gender: 'Woman', location: 'Monaco', bio: 'Yacht captain, sommelier, and part-time philosopher. Adventure awaits.', photos: ['https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80'], interests: ['Sailing', 'Wine', 'Fitness', 'Travel'] },
]

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<DiscoverProfile[]>(DEMO_PROFILES)
  const [currentMatch, setCurrentMatch] = useState<DiscoverProfile | null>(null)
  const [expandedProfile, setExpandedProfile] = useState<DiscoverProfile | null>(null)
  const [currentUserId, setCurrentUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProfiles = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setCurrentUserId(user.id)

        const { data: swiped } = await supabase
          .from('swipes').select('swiped_id').eq('swiper_id', user.id)
        const swipedIds = (swiped || []).map((s: { swiped_id: string }) => s.swiped_id)
        swipedIds.push(user.id)

        const { data: users } = await supabase
          .from('users')
          .select('id, name, age, gender, location, bio')
          .not('id', 'in', `(${swipedIds.join(',')})`)
          .limit(20)

        if (users && users.length > 0) {
          const profilesWithPhotos = await Promise.all(users.map(async (u: { id: string; name: string; age: number; gender: string; location: string; bio: string }) => {
            const { data: profile } = await supabase
              .from('profiles').select('photos, interests').eq('user_id', u.id).single()
            return { ...u, photos: profile?.photos || [], interests: profile?.interests || [] }
          }))
          setProfiles(profilesWithPhotos.length > 0 ? profilesWithPhotos : DEMO_PROFILES)
        }
      }
      setLoading(false)
    }
    loadProfiles()
  }, [])

  const handleSwipe = useCallback(async (direction: 'like' | 'pass') => {
    if (profiles.length === 0) return
    const swiped = profiles[0]

    setProfiles(prev => prev.slice(1))

    if (!currentUserId || swiped.id.startsWith('demo')) return

    await supabase.from('swipes').insert({
      swiper_id: currentUserId,
      swiped_id: swiped.id,
      direction,
    })

    if (direction === 'like') {
      const { data: existingSwipe } = await supabase
        .from('swipes')
        .select()
        .eq('swiper_id', swiped.id)
        .eq('swiped_id', currentUserId)
        .eq('direction', 'like')
        .single()

      if (existingSwipe) {
        // It's a match!
        setCurrentMatch(swiped)
      }
    }
  }, [profiles, currentUserId])

  if (loading) {
    return (
      <div className="page-bg flex items-center justify-center min-h-screen">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
            <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
          </svg>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="page-bg flex flex-col min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-12 pb-4">
        <div>
          <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', fontWeight: 300, color: '#F7E7CE' }}>Discover</h1>
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.75rem', color: 'rgba(247,231,206,0.4)', letterSpacing: '0.08em' }}>
            {profiles.length} profiles nearby
          </p>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(247,231,206,0.6)" strokeWidth="1.5" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" />
          </svg>
        </motion.button>
      </div>

      {/* Card stack */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-4">
        <div className="relative w-full max-w-sm" style={{ height: 520 }}>
          <AnimatePresence mode="popLayout">
            {profiles.length > 0 ? (
              profiles.slice(0, 3).map((profile, index) => (
                <SwipeCard
                  key={profile.id}
                  profile={profile}
                  onSwipe={handleSwipe}
                  onExpand={() => setExpandedProfile(profile)}
                  isTop={index === 0}
                  index={index}
                />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center glass-card rounded-card"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                >
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(212,175,55,0.4)" strokeWidth="1">
                    <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                  </svg>
                </motion.div>
                <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.8rem', fontWeight: 300, color: 'rgba(247,231,206,0.6)', marginTop: 20 }}>
                  All caught up
                </h3>
                <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.85rem', color: 'rgba(247,231,206,0.3)', marginTop: 8, textAlign: 'center', padding: '0 24px' }}>
                  Come back later for new profiles
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action buttons */}
        {profiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-6 mt-6"
          >
            <PassButton onClick={() => handleSwipe('pass')} size={26} />
            <StarButton onClick={() => {}} size={22} />
            <HeartButton onClick={() => handleSwipe('like')} size={32} />
          </motion.div>
        )}
      </div>

      {/* Match Celebration */}
      <AnimatePresence>
        {currentMatch && (
          <MatchCelebration
            profile={currentMatch}
            onClose={() => setCurrentMatch(null)}
            onMessage={() => { setCurrentMatch(null) }}
          />
        )}
      </AnimatePresence>

      {/* Expanded Profile */}
      <AnimatePresence>
        {expandedProfile && (
          <ProfileExpandedModal
            profile={expandedProfile}
            onClose={() => setExpandedProfile(null)}
            onLike={() => { handleSwipe('like'); setExpandedProfile(null) }}
            onPass={() => { handleSwipe('pass'); setExpandedProfile(null) }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
