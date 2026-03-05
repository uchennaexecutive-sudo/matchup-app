'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Message } from '@/types'

const DEMO_MESSAGES = [
  { id: '1', sender_id: 'other', content: 'Hi! I noticed you love traveling too. Where was your favorite trip?', created_at: '2024-01-01T10:00:00Z', type: 'text' },
  { id: '2', sender_id: 'me', content: 'Oh definitely the Amalfi Coast last summer. The sunsets were unreal. You?', created_at: '2024-01-01T10:02:00Z', type: 'text' },
  { id: '3', sender_id: 'other', content: 'I just got back from Santorini! We clearly have the same taste in destinations ✨', created_at: '2024-01-01T10:05:00Z', type: 'text' },
  { id: '4', sender_id: 'me', content: 'Ha, definitely! Have you been to Positano?', created_at: '2024-01-01T10:08:00Z', type: 'text' },
  { id: '5', sender_id: 'other', content: 'Not yet but it\'s on my list. Maybe we could go together someday? 😊', created_at: '2024-01-01T10:10:00Z', type: 'text' },
]

const DEMO_MATCH = {
  name: 'Sophia',
  age: 28,
  photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
}

function formatTime(dateString: string) {
  const d = new Date(dateString)
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
}

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const matchId = params.id as string
  const [messages, setMessages] = useState<any[]>(DEMO_MESSAGES)
  const [input, setInput] = useState('')
  const [currentUserId, setCurrentUserId] = useState('me')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) setCurrentUserId(user.id)
    })

    // Load real messages if not demo
    if (!matchId.startsWith('dm')) {
      const loadMessages = async () => {
        const { data } = await supabase
          .from('messages')
          .select('*')
          .eq('match_id', matchId)
          .order('created_at', { ascending: true })
        if (data && data.length > 0) setMessages(data)
      }
      loadMessages()

      // Subscribe to realtime
      const channel = supabase
        .channel(`match_${matchId}`)
        .on('postgres_changes', {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `match_id=eq.${matchId}`,
        }, payload => {
          setMessages(prev => [...prev, payload.new as Message])
        })
        .subscribe()

      return () => { supabase.removeChannel(channel) }
    }
  }, [matchId])

  const sendMessage = async () => {
    const content = input.trim()
    if (!content) return
    setInput('')

    const newMsg = {
      id: Date.now().toString(),
      sender_id: currentUserId === 'me' ? 'me' : currentUserId,
      content,
      created_at: new Date().toISOString(),
      type: 'text',
    }

    setMessages(prev => [...prev, newMsg])

    // Simulate typing response for demo
    if (matchId.startsWith('dm')) {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          sender_id: 'other',
          content: 'That sounds wonderful! I\'d love that.',
          created_at: new Date().toISOString(),
          type: 'text',
        }])
      }, 2000)
    } else {
      await supabase.from('messages').insert({
        match_id: matchId,
        sender_id: currentUserId,
        content,
        type: 'text',
      })
    }
  }

  const isMe = (senderId: string) => senderId === 'me' || senderId === currentUserId

  return (
    <div className="flex flex-col" style={{ height: '100dvh', background: '#000' }}>
      {/* Header */}
      <div
        className="flex items-center gap-4 px-4 pt-safe"
        style={{
          paddingTop: 'max(48px, env(safe-area-inset-top))',
          paddingBottom: 16,
          background: 'rgba(0,0,0,0.9)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <button
          onClick={() => router.back()}
          style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F7E7CE" strokeWidth="2" strokeLinecap="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(212,175,55,0.4)', flexShrink: 0 }}>
          <img src={DEMO_MATCH.photo} alt={DEMO_MATCH.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex-1">
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.3rem', color: '#F7E7CE', lineHeight: 1 }}>
            {DEMO_MATCH.name}, {DEMO_MATCH.age}
          </h2>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#4CAF50' }} />
            <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.7rem', color: 'rgba(247,231,206,0.4)' }}>Online now</span>
          </div>
        </div>

        <button style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(247,231,206,0.6)" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4" style={{ paddingBottom: 100 }}>
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => {
            const mine = isMe(msg.sender_id)
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className={`flex mb-3 ${mine ? 'justify-end' : 'justify-start'}`}
              >
                {!mine && (
                  <div style={{ width: 28, height: 28, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, marginRight: 8, alignSelf: 'flex-end' }}>
                    <img src={DEMO_MATCH.photo} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <div style={{ maxWidth: '70%' }}>
                  <div
                    style={{
                      padding: '12px 16px',
                      borderRadius: mine ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                      background: mine
                        ? 'linear-gradient(135deg, rgba(212,175,55,0.25), rgba(212,175,55,0.12))'
                        : 'rgba(255,255,255,0.07)',
                      border: mine
                        ? '1px solid rgba(212,175,55,0.3)'
                        : '1px solid rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.9rem', color: mine ? '#F7E7CE' : 'rgba(247,231,206,0.85)', lineHeight: 1.5 }}>
                      {msg.content}
                    </p>
                  </div>
                  <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', color: 'rgba(247,231,206,0.25)', marginTop: 4, textAlign: mine ? 'right' : 'left' }}>
                    {formatTime(msg.created_at)}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 mb-3"
            >
              <div style={{ width: 28, height: 28, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                <img src={DEMO_MATCH.photo} alt="" className="w-full h-full object-cover" />
              </div>
              <div style={{ padding: '12px 16px', borderRadius: '20px 20px 20px 4px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: 4, alignItems: 'center' }}>
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                    style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(247,231,206,0.4)' }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div
        className="fixed bottom-0 left-0 right-0 px-4 py-3"
        style={{
          background: 'rgba(0,0,0,0.9)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingBottom: 'max(16px, env(safe-area-inset-bottom))',
        }}
      >
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2" style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 24, border: '1px solid rgba(255,255,255,0.1)', padding: '12px 16px' }}>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
              placeholder="Type a message..."
              style={{
                background: 'none', border: 'none', outline: 'none', flex: 1,
                fontFamily: 'var(--font-montserrat)', fontSize: '0.9rem', color: '#F7E7CE',
              }}
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.88 }}
            whileHover={{ scale: 1.05 }}
            onClick={sendMessage}
            disabled={!input.trim()}
            style={{
              width: 46, height: 46, borderRadius: '50%',
              background: input.trim() ? 'linear-gradient(135deg, #D4AF37, #F0D060)' : 'rgba(255,255,255,0.08)',
              border: 'none', cursor: input.trim() ? 'pointer' : 'default',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s ease',
              boxShadow: input.trim() ? '0 0 16px rgba(212,175,55,0.4)' : 'none',
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={input.trim() ? '#000' : 'rgba(247,231,206,0.3)'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  )
}
