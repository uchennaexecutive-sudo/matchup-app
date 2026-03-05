'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { MatchupLogo } from '@/components/ui/MatchupLogo'
import { supabase } from '@/lib/supabase'

export default function SplashPage() {
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      await new Promise(r => setTimeout(r, 2800))
      const { data: { session } } = await supabase.auth.getSession()
      if (session) {
        router.replace('/discover')
      } else {
        router.replace('/login')
      }
    }
    checkAuth()
  }, [router])

  return (
    <div className="page-bg flex flex-col items-center justify-center min-h-screen overflow-hidden">
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 400, height: 400,
            background: 'radial-gradient(ellipse, rgba(212,175,55,0.12) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
      </div>

      {/* Gold particles */}
      {[...Array(14)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed w-0.5 h-0.5 rounded-full"
          style={{ background: '#D4AF37', left: `${8 + i * 6.5}%`, top: `${15 + (i % 6) * 14}%` }}
          animate={{ y: [0, -30, 0], opacity: [0, 0.9, 0], scale: [0, 1.5, 0] }}
          transition={{ repeat: Infinity, duration: 3 + (i % 3), delay: i * 0.2, ease: 'easeInOut' }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-6 relative z-10"
      >
        <MatchupLogo size="lg" animate={true} />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{
            fontFamily: 'var(--font-cormorant)', fontStyle: 'italic',
            color: 'rgba(247,231,206,0.5)', fontSize: '1.1rem', letterSpacing: '0.1em',
          }}
        >
          Where luxury meets love
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8" style={{ width: 120 }}>
          <div style={{ height: 1, background: 'rgba(212,175,55,0.2)', borderRadius: 1, overflow: 'hidden' }}>
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              style={{ height: '100%', background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
