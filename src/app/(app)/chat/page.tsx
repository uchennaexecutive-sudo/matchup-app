'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Match } from '@/types'
import Link from 'next/link'

const DEMO_MATCHES = [
  { id: 'dm1', name: 'Sophia', age: 28, photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80', lastMessage: 'I love that restaurant too! 🍷', time: '2m ago', unread: 2 },
  { id: 'dm2', name: 'Camille', age: 29, photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80', lastMessage: 'When are you free this weekend?', time: '1h ago', unread: 1 },
  { id: 'dm3', name: 'Isabella', age: 26, photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80', lastMessage: 'That sounds amazing!', time: '3h ago', unread: 0 },
  { id: 'dm4', name: 'Alexandre', age: 32, photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80', lastMessage: 'Looking forward to it', time: 'Yesterday', unread: 0 },
]

export default function ChatListPage() {
  const [matches, setMatches] = useState(DEMO_MATCHES)

  return (
    <div className="page-bg min-h-screen">
      {/* Header */}
      <div className="px-6 pt-14 pb-6">
        <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.2rem', fontWeight: 300, color: '#F7E7CE' }}>Messages</h1>
        <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.75rem', color: 'rgba(247,231,206,0.4)', letterSpacing: '0.08em' }}>
          {matches.filter(m => m.unread > 0).length} unread conversations
        </p>
      </div>

      {/* Match row */}
      <div className="px-6 mb-6">
        <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', letterSpacing: '0.15em', color: 'rgba(247,231,206,0.4)', textTransform: 'uppercase', marginBottom: 14 }}>New Matches</p>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {matches.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center gap-2 cursor-pointer flex-shrink-0"
            >
              <Link href={`/chat/${m.id}`}>
                <div className="relative">
                  <div
                    style={{
                      width: 66, height: 66, borderRadius: '50%', overflow: 'hidden',
                      border: '2px solid #D4AF37',
                      boxShadow: '0 0 16px rgba(212,175,55,0.35)',
                    }}
                  >
                    <img src={m.photo} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  {m.unread > 0 && (
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      style={{
                        position: 'absolute', top: 0, right: 0,
                        width: 18, height: 18, borderRadius: '50%',
                        background: '#D4AF37',
                        border: '2px solid #000',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: 'var(--font-montserrat)', fontSize: '0.6rem', fontWeight: 700, color: '#000',
                      }}
                    >
                      {m.unread}
                    </motion.div>
                  )}
                </div>
                <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.72rem', color: 'rgba(247,231,206,0.7)', textAlign: 'center', maxWidth: 66, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {m.name}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 8 }} />

      {/* Message list */}
      <div>
        {matches.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.07 }}
          >
            <Link href={`/chat/${m.id}`} style={{ textDecoration: 'none' }}>
              <motion.div
                whileTap={{ background: 'rgba(255,255,255,0.04)' }}
                className="flex items-center gap-4 px-6 py-4"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
              >
                <div className="relative flex-shrink-0">
                  <div style={{ width: 54, height: 54, borderRadius: '50%', overflow: 'hidden', border: m.unread > 0 ? '2px solid rgba(212,175,55,0.6)' : '2px solid rgba(255,255,255,0.1)' }}>
                    <img src={m.photo} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  {/* Online dot */}
                  <div style={{ position: 'absolute', bottom: 2, right: 2, width: 10, height: 10, borderRadius: '50%', background: '#4CAF50', border: '2px solid #000' }} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', color: '#F7E7CE', fontWeight: m.unread > 0 ? 500 : 400 }}>
                      {m.name}
                    </span>
                    <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', color: m.unread > 0 ? '#D4AF37' : 'rgba(247,231,206,0.3)' }}>
                      {m.time}
                    </span>
                  </div>
                  <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.82rem', color: m.unread > 0 ? 'rgba(247,231,206,0.7)' : 'rgba(247,231,206,0.35)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: m.unread > 0 ? 500 : 400 }}>
                    {m.lastMessage}
                  </p>
                </div>

                {m.unread > 0 && (
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg, #D4AF37, #F0D060)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', fontWeight: 700, color: '#000', flexShrink: 0 }}>
                    {m.unread}
                  </div>
                )}
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Empty state shown when no matches */}
      {matches.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 px-8">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="rgba(212,175,55,0.4)" strokeWidth="1">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </motion.div>
          <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.6rem', fontWeight: 300, color: 'rgba(247,231,206,0.5)', marginTop: 16 }}>No messages yet</h3>
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.85rem', color: 'rgba(247,231,206,0.3)', marginTop: 8, textAlign: 'center' }}>
            Start swiping to find your match
          </p>
        </div>
      )}
    </div>
  )
}
