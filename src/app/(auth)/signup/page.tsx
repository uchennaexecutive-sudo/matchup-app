'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { MatchupLogo } from '@/components/ui/MatchupLogo'
import { GoldButton } from '@/components/ui/GoldButton'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default function SignupPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    setLoading(true)
    setError('')

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/onboarding` }
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    if (data.user) {
      // Create user record
      await supabase.from('users').insert({
        id: data.user.id,
        email: data.user.email,
      }).select().single()

      if (data.session) {
        router.replace('/onboarding')
      } else {
        setSuccess(true)
      }
    }
    setLoading(false)
  }

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/onboarding` }
    })
  }

  if (success) {
    return (
      <div className="page-bg flex flex-col items-center justify-center min-h-screen px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6"
        >
          <div style={{ fontSize: '4rem' }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" className="mx-auto">
              <defs>
                <linearGradient id="checkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#F0D060" />
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="11" stroke="url(#checkGrad)" strokeWidth="1.5" fill="rgba(212,175,55,0.1)" />
              <path d="M7 12l3.5 3.5L17 9" stroke="url(#checkGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', color: '#F7E7CE', fontWeight: 300 }}>
            Check your email
          </h2>
          <p style={{ color: 'rgba(247,231,206,0.5)', fontFamily: 'var(--font-montserrat)', fontSize: '0.9rem' }}>
            We sent a confirmation link to<br />
            <span style={{ color: '#D4AF37' }}>{email}</span>
          </p>
          <Link href="/login">
            <GoldButton variant="glass">Back to Sign In</GoldButton>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="page-bg flex flex-col items-center justify-center min-h-screen px-6 py-12">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '60%', height: '60%', background: 'radial-gradient(ellipse, rgba(212,175,55,0.05) 0%, transparent 70%)', borderRadius: '50%' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm relative z-10"
      >
        <div className="flex flex-col items-center mb-10">
          <MatchupLogo size="sm" animate={false} />
          <p style={{ marginTop: 12, fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', color: 'rgba(247,231,206,0.4)', fontSize: '1rem', letterSpacing: '0.08em' }}>
            Join the elite
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          whileHover={{ y: -1 }}
          onClick={handleGoogle}
          className="w-full flex items-center justify-center gap-3 mb-6"
          style={{ padding: '14px 24px', background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, color: '#F7E7CE', fontFamily: 'var(--font-montserrat)', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', letterSpacing: '0.04em' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </motion.button>

        <div className="flex items-center gap-4 mb-6">
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          <span style={{ color: 'rgba(247,231,206,0.3)', fontFamily: 'var(--font-montserrat)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>OR</span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          {[
            { label: 'Email', type: 'email', value: email, setter: setEmail, placeholder: 'your@email.com' },
            { label: 'Password', type: 'password', value: password, setter: setPassword, placeholder: '8+ characters' },
            { label: 'Confirm Password', type: 'password', value: confirmPassword, setter: setConfirmPassword, placeholder: 'Repeat password' },
          ].map(({ label, type, value, setter, placeholder }) => (
            <div key={label}>
              <label style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(247,231,206,0.5)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
                {label}
              </label>
              <input
                type={type}
                value={value}
                onChange={e => setter(e.target.value)}
                placeholder={placeholder}
                required
                className="input-glass"
              />
            </div>
          ))}

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{ color: 'rgba(255,100,100,0.9)', fontFamily: 'var(--font-montserrat)', fontSize: '0.8rem', padding: '10px 14px', background: 'rgba(255,60,60,0.08)', borderRadius: 10, border: '1px solid rgba(255,60,60,0.2)' }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <div className="pt-2">
            <GoldButton type="submit" fullWidth loading={loading} size="lg">
              Create Account
            </GoldButton>
          </div>

          <p style={{ color: 'rgba(247,231,206,0.25)', fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', textAlign: 'center', lineHeight: 1.6 }}>
            By joining, you agree to our Terms of Service and Privacy Policy
          </p>
        </form>

        <div className="text-center mt-6">
          <span style={{ color: 'rgba(247,231,206,0.4)', fontFamily: 'var(--font-montserrat)', fontSize: '0.85rem' }}>Already a member? </span>
          <Link href="/login" style={{ color: '#D4AF37', fontFamily: 'var(--font-montserrat)', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
        </div>
      </motion.div>
    </div>
  )
}
