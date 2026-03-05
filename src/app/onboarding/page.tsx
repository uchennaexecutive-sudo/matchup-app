'use client'
import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useDropzone } from 'react-dropzone'
import { supabase } from '@/lib/supabase'
import { GoldButton } from '@/components/ui/GoldButton'
import { MatchupLogo } from '@/components/ui/MatchupLogo'
import { INTERESTS } from '@/types'

const TOTAL_STEPS = 5

const genders = ['Man', 'Woman', 'Non-binary', 'Other']

interface OnboardingData {
  name: string
  age: string
  gender: string
  location: string
  photos: File[]
  videoFile: File | null
  bio: string
  interests: string[]
  pref_age_min: string
  pref_age_max: string
  pref_distance: string
  pref_gender: string
}

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<OnboardingData>({
    name: '', age: '', gender: '', location: '',
    photos: [], videoFile: null,
    bio: '', interests: [],
    pref_age_min: '21', pref_age_max: '45',
    pref_distance: '50', pref_gender: 'any',
  })

  const progress = (step / TOTAL_STEPS) * 100

  const onPhotoDrop = useCallback((accepted: File[]) => {
    setData(d => ({ ...d, photos: [...d.photos, ...accepted].slice(0, 6) }))
  }, [])

  const { getRootProps: getPhotoProps, getInputProps: getPhotoInput, isDragActive } = useDropzone({
    onDrop: onPhotoDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 6,
  })

  const onVideoDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) setData(d => ({ ...d, videoFile: accepted[0] }))
  }, [])

  const { getRootProps: getVideoProps, getInputProps: getVideoInput } = useDropzone({
    onDrop: onVideoDrop,
    accept: { 'video/*': ['.mp4', '.mov', '.webm'] },
    maxFiles: 1,
  })

  const toggleInterest = (interest: string) => {
    setData(d => ({
      ...d,
      interests: d.interests.includes(interest)
        ? d.interests.filter(i => i !== interest)
        : [...d.interests, interest].slice(0, 10),
    }))
  }

  const handleSubmit = async () => {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.replace('/login'); return }

    try {
      // Upload photos
      const photoUrls: string[] = []
      for (const photo of data.photos) {
        const ext = photo.name.split('.').pop()
        const path = `${user.id}/${Date.now()}.${ext}`
        const { data: upload } = await supabase.storage.from('photos').upload(path, photo)
        if (upload) {
          const { data: url } = supabase.storage.from('photos').getPublicUrl(path)
          photoUrls.push(url.publicUrl)
        }
      }

      // Upload video
      let videoUrl = null
      if (data.videoFile) {
        const ext = data.videoFile.name.split('.').pop()
        const path = `${user.id}/${Date.now()}.${ext}`
        await supabase.storage.from('videos').upload(path, data.videoFile)
        const { data: url } = supabase.storage.from('videos').getPublicUrl(path)
        videoUrl = url.publicUrl
      }

      // Update user
      await supabase.from('users').upsert({
        id: user.id,
        email: user.email,
        name: data.name,
        age: parseInt(data.age),
        gender: data.gender,
        location: data.location,
        bio: data.bio,
      })

      // Create profile
      await supabase.from('profiles').upsert({
        user_id: user.id,
        photos: photoUrls,
        video_url: videoUrl,
        interests: data.interests,
        preferences: {
          age_min: parseInt(data.pref_age_min),
          age_max: parseInt(data.pref_age_max),
          distance: parseInt(data.pref_distance),
          gender: data.pref_gender,
        },
      })

      router.replace('/discover')
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  const canNext = () => {
    if (step === 1) return data.name && data.age && data.gender
    if (step === 2) return data.photos.length > 0
    if (step === 3) return true
    if (step === 4) return data.bio.length > 10 && data.interests.length > 0
    if (step === 5) return true
    return false
  }

  return (
    <div className="page-bg min-h-screen flex flex-col px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <MatchupLogo size="sm" animate={false} />
        <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.75rem', color: 'rgba(247,231,206,0.4)', letterSpacing: '0.1em' }}>
          {step} of {TOTAL_STEPS}
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 2, marginBottom: 40, overflow: 'hidden' }}>
        <motion.div
          style={{ height: '100%', background: 'linear-gradient(90deg, #D4AF37, #F0D060)', borderRadius: 2 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        />
      </div>

      {/* Steps */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col"
        >
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.2rem', fontWeight: 300, color: '#F7E7CE', marginBottom: 4 }}>
                  About You
                </h2>
                <p style={{ color: 'rgba(247,231,206,0.4)', fontFamily: 'var(--font-montserrat)', fontSize: '0.875rem' }}>
                  Tell us who you are
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(247,231,206,0.5)', textTransform: 'uppercase' }}>First Name</label>
                  <input value={data.name} onChange={e => setData(d => ({ ...d, name: e.target.value }))} placeholder="Your name" className="input-glass" />
                </div>
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(247,231,206,0.5)', textTransform: 'uppercase' }}>Age</label>
                  <input type="number" value={data.age} onChange={e => setData(d => ({ ...d, age: e.target.value }))} placeholder="25" min="18" max="99" className="input-glass" />
                </div>
                <div>
                  <label className="block mb-3" style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(247,231,206,0.5)', textTransform: 'uppercase' }}>I am a...</label>
                  <div className="flex gap-3 flex-wrap">
                    {genders.map(g => (
                      <motion.button
                        key={g}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setData(d => ({ ...d, gender: g }))}
                        style={{
                          padding: '10px 20px',
                          borderRadius: 9999,
                          border: data.gender === g ? '1px solid rgba(212,175,55,0.6)' : '1px solid rgba(255,255,255,0.12)',
                          background: data.gender === g ? 'rgba(212,175,55,0.15)' : 'rgba(255,255,255,0.04)',
                          color: data.gender === g ? '#D4AF37' : 'rgba(247,231,206,0.5)',
                          fontFamily: 'var(--font-montserrat)',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          backdropFilter: 'blur(8px)',
                        }}
                      >
                        {g}
                      </motion.button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(247,231,206,0.5)', textTransform: 'uppercase' }}>City</label>
                  <input value={data.location} onChange={e => setData(d => ({ ...d, location: e.target.value }))} placeholder="New York, NY" className="input-glass" />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.2rem', fontWeight: 300, color: '#F7E7CE', marginBottom: 4 }}>Your Photos</h2>
                <p style={{ color: 'rgba(247,231,206,0.4)', fontFamily: 'var(--font-montserrat)', fontSize: '0.875rem' }}>Add up to 6 photos</p>
              </div>

              <div
                {...getPhotoProps()}
                style={{
                  border: `2px dashed ${isDragActive ? 'rgba(212,175,55,0.6)' : 'rgba(255,255,255,0.12)'}`,
                  borderRadius: 16,
                  padding: 32,
                  textAlign: 'center',
                  background: isDragActive ? 'rgba(212,175,55,0.05)' : 'rgba(255,255,255,0.02)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <input {...getPhotoInput()} />
                <div style={{ color: 'rgba(247,231,206,0.4)', fontFamily: 'var(--font-montserrat)', fontSize: '0.875rem' }}>
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(212,175,55,0.5)" strokeWidth="1.5" strokeLinecap="round" className="mx-auto">
                      <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                    </svg>
                  </div>
                  Drop photos here or tap to select
                </div>
              </div>

              {data.photos.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                  {data.photos.map((photo, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative"
                      style={{ aspectRatio: '3/4', borderRadius: 12, overflow: 'hidden', background: 'rgba(255,255,255,0.05)' }}
                    >
                      <img src={URL.createObjectURL(photo)} alt="" className="w-full h-full object-cover" />
                      {i === 0 && (
                        <div style={{ position: 'absolute', top: 6, left: 6, background: 'rgba(212,175,55,0.9)', borderRadius: 6, padding: '2px 8px', fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', fontWeight: 600, color: '#000', letterSpacing: '0.05em' }}>MAIN</div>
                      )}
                      <button
                        onClick={() => setData(d => ({ ...d, photos: d.photos.filter((_, j) => j !== i) }))}
                        style={{ position: 'absolute', top: 6, right: 6, width: 24, height: 24, borderRadius: '50%', background: 'rgba(0,0,0,0.7)', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}
                      >×</button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.2rem', fontWeight: 300, color: '#F7E7CE', marginBottom: 4 }}>Video Profile</h2>
                <p style={{ color: 'rgba(247,231,206,0.4)', fontFamily: 'var(--font-montserrat)', fontSize: '0.875rem' }}>30-second intro — optional but powerful</p>
              </div>

              <div {...getVideoProps()} style={{ border: '2px dashed rgba(255,255,255,0.12)', borderRadius: 16, padding: 48, textAlign: 'center', background: 'rgba(255,255,255,0.02)', cursor: 'pointer' }}>
                <input {...getVideoInput()} />
                {data.videoFile ? (
                  <div style={{ color: '#D4AF37', fontFamily: 'var(--font-montserrat)', fontSize: '0.875rem' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" className="mx-auto mb-2">
                      <polygon points="5 3 19 12 5 21 5 3" fill="rgba(212,175,55,0.2)" />
                    </svg>
                    {data.videoFile.name}
                  </div>
                ) : (
                  <div style={{ color: 'rgba(247,231,206,0.4)', fontFamily: 'var(--font-montserrat)', fontSize: '0.875rem' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(212,175,55,0.4)" strokeWidth="1.5" className="mx-auto mb-3">
                      <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" />
                    </svg>
                    Tap to upload a short intro video
                  </div>
                )}
              </div>

              <div className="glass rounded-glass p-4">
                <p style={{ color: 'rgba(247,231,206,0.5)', fontFamily: 'var(--font-montserrat)', fontSize: '0.8rem', lineHeight: 1.7 }}>
                  Profiles with video get <span style={{ color: '#D4AF37', fontWeight: 600 }}>3x more matches</span>. Be authentic — introduce yourself, share your passion, make them smile.
                </p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.2rem', fontWeight: 300, color: '#F7E7CE', marginBottom: 4 }}>Your Story</h2>
                <p style={{ color: 'rgba(247,231,206,0.4)', fontFamily: 'var(--font-montserrat)', fontSize: '0.875rem' }}>Bio + interests</p>
              </div>

              <div>
                <label className="block mb-2" style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(247,231,206,0.5)', textTransform: 'uppercase' }}>Bio</label>
                <textarea
                  value={data.bio}
                  onChange={e => setData(d => ({ ...d, bio: e.target.value }))}
                  placeholder="Write something that captures who you really are..."
                  maxLength={300}
                  rows={4}
                  className="input-glass resize-none"
                  style={{ resize: 'none' }}
                />
                <div style={{ textAlign: 'right', marginTop: 4, color: 'rgba(247,231,206,0.3)', fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem' }}>
                  {data.bio.length}/300
                </div>
              </div>

              <div>
                <label className="block mb-3" style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(247,231,206,0.5)', textTransform: 'uppercase' }}>
                  Interests ({data.interests.length}/10)
                </label>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map(interest => {
                    const active = data.interests.includes(interest)
                    return (
                      <motion.button
                        key={interest}
                        whileTap={{ scale: 0.93 }}
                        onClick={() => toggleInterest(interest)}
                        style={{
                          padding: '8px 16px',
                          borderRadius: 9999,
                          border: active ? '1px solid rgba(212,175,55,0.6)' : '1px solid rgba(255,255,255,0.1)',
                          background: active ? 'rgba(212,175,55,0.15)' : 'rgba(255,255,255,0.03)',
                          color: active ? '#D4AF37' : 'rgba(247,231,206,0.45)',
                          fontFamily: 'var(--font-montserrat)',
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        {interest}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <div>
                <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.2rem', fontWeight: 300, color: '#F7E7CE', marginBottom: 4 }}>Your Preferences</h2>
                <p style={{ color: 'rgba(247,231,206,0.4)', fontFamily: 'var(--font-montserrat)', fontSize: '0.875rem' }}>Who would you like to meet?</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block mb-3" style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(247,231,206,0.5)', textTransform: 'uppercase' }}>
                    Show me
                  </label>
                  <div className="flex gap-3 flex-wrap">
                    {['any', 'Man', 'Woman', 'Non-binary'].map(g => (
                      <motion.button
                        key={g}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setData(d => ({ ...d, pref_gender: g }))}
                        style={{
                          padding: '10px 20px', borderRadius: 9999,
                          border: data.pref_gender === g ? '1px solid rgba(212,175,55,0.6)' : '1px solid rgba(255,255,255,0.12)',
                          background: data.pref_gender === g ? 'rgba(212,175,55,0.15)' : 'rgba(255,255,255,0.04)',
                          color: data.pref_gender === g ? '#D4AF37' : 'rgba(247,231,206,0.5)',
                          fontFamily: 'var(--font-montserrat)', fontSize: '0.85rem', cursor: 'pointer',
                        }}
                      >
                        {g === 'any' ? 'Everyone' : g}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block mb-3" style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(247,231,206,0.5)', textTransform: 'uppercase' }}>
                    Age Range: {data.pref_age_min} – {data.pref_age_max}
                  </label>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label style={{ color: 'rgba(247,231,206,0.3)', fontSize: '0.75rem', fontFamily: 'var(--font-montserrat)', display: 'block', marginBottom: 6 }}>Min</label>
                      <input type="number" value={data.pref_age_min} onChange={e => setData(d => ({ ...d, pref_age_min: e.target.value }))} min="18" max="99" className="input-glass" />
                    </div>
                    <div className="flex-1">
                      <label style={{ color: 'rgba(247,231,206,0.3)', fontSize: '0.75rem', fontFamily: 'var(--font-montserrat)', display: 'block', marginBottom: 6 }}>Max</label>
                      <input type="number" value={data.pref_age_max} onChange={e => setData(d => ({ ...d, pref_age_max: e.target.value }))} min="18" max="99" className="input-glass" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block mb-2" style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(247,231,206,0.5)', textTransform: 'uppercase' }}>
                    Max Distance: {data.pref_distance} km
                  </label>
                  <input type="range" value={data.pref_distance} onChange={e => setData(d => ({ ...d, pref_distance: e.target.value }))} min="5" max="500" className="w-full" style={{ accentColor: '#D4AF37' }} />
                  <div className="flex justify-between mt-1">
                    <span style={{ color: 'rgba(247,231,206,0.3)', fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem' }}>5 km</span>
                    <span style={{ color: 'rgba(247,231,206,0.3)', fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem' }}>500 km</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex gap-4 mt-8 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        {step > 1 && (
          <GoldButton variant="glass" onClick={() => setStep(s => s - 1)} size="md">
            Back
          </GoldButton>
        )}
        <div className="flex-1">
          {step < TOTAL_STEPS ? (
            <GoldButton fullWidth onClick={() => setStep(s => s + 1)} disabled={!canNext()} size="lg">
              Continue
            </GoldButton>
          ) : (
            <GoldButton fullWidth onClick={handleSubmit} loading={loading} size="lg">
              Start Matching
            </GoldButton>
          )}
        </div>
      </div>
    </div>
  )
}
