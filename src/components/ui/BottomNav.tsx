'use client'
import { motion } from 'framer-motion'
import { usePathname, useRouter } from 'next/navigation'

const navItems = [
  {
    path: '/discover',
    label: 'Discover',
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="navHeart" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#F0D060" />
          </linearGradient>
        </defs>
        <path
          d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"
          fill={active ? 'url(#navHeart)' : 'none'}
          stroke={active ? 'url(#navHeart)' : 'rgba(247,231,206,0.4)'}
          strokeWidth={active ? 0 : 1.5}
        />
      </svg>
    ),
  },
  {
    path: '/reels',
    label: 'Reels',
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#D4AF37' : 'rgba(247,231,206,0.4)'} strokeWidth={1.5} strokeLinecap="round">
        <polygon points="23 7 16 12 23 17 23 7" fill={active ? '#D4AF37' : 'none'} />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" fill={active ? 'rgba(212,175,55,0.2)' : 'none'} />
      </svg>
    ),
  },
  {
    path: '/chat',
    label: 'Messages',
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#D4AF37' : 'rgba(247,231,206,0.4)'} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill={active ? 'rgba(212,175,55,0.15)' : 'none'} />
      </svg>
    ),
  },
  {
    path: '/profile',
    label: 'Profile',
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#D4AF37' : 'rgba(247,231,206,0.4)'} strokeWidth={1.5} strokeLinecap="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" fill={active ? 'rgba(212,175,55,0.1)' : 'none'} />
        <circle cx="12" cy="7" r="4" fill={active ? 'rgba(212,175,55,0.2)' : 'none'} />
      </svg>
    ),
  },
]

export function BottomNav() {
  const pathname = usePathname()
  const router = useRouter()

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-4 pb-safe"
      style={{
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        paddingBottom: 'max(20px, env(safe-area-inset-bottom))',
        paddingTop: '12px',
      }}
    >
      {navItems.map((item) => {
        const active = pathname === item.path || pathname.startsWith(item.path + '/')
        return (
          <motion.button
            key={item.path}
            whileTap={{ scale: 0.88 }}
            onClick={() => router.push(item.path)}
            className="flex flex-col items-center gap-1 tap-target"
            style={{ background: 'none', border: 'none', cursor: 'pointer', minWidth: 56 }}
          >
            <div className="relative">
              {item.icon(active)}
              {active && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                  style={{ background: '#D4AF37' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </div>
            <span
              className="text-[10px] uppercase tracking-widest"
              style={{
                fontFamily: 'var(--font-montserrat)',
                color: active ? '#D4AF37' : 'rgba(247,231,206,0.35)',
                fontWeight: active ? 600 : 400,
              }}
            >
              {item.label}
            </span>
          </motion.button>
        )
      })}
    </motion.nav>
  )
}
