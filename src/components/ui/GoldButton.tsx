'use client'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface GoldButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'gold' | 'glass' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  className?: string
  loading?: boolean
}

const variants = {
  gold: {
    background: 'linear-gradient(135deg, #D4AF37 0%, #F0D060 50%, #C9A84C 100%)',
    border: 'none',
    color: '#000',
  },
  glass: {
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.15)',
    color: '#F7E7CE',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  },
  outline: {
    background: 'transparent',
    border: '1px solid rgba(212,175,55,0.5)',
    color: '#D4AF37',
  },
}

const sizes = {
  sm: { padding: '10px 20px', fontSize: '0.8rem', borderRadius: '10px' },
  md: { padding: '14px 28px', fontSize: '0.875rem', borderRadius: '12px' },
  lg: { padding: '18px 36px', fontSize: '1rem', borderRadius: '14px' },
}

export function GoldButton({
  children,
  onClick,
  variant = 'gold',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  className = '',
  loading = false,
}: GoldButtonProps) {
  const variantStyle = variants[variant]
  const sizeStyle = sizes[size]

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      whileHover={disabled ? {} : {
        y: -1,
        boxShadow: variant === 'gold' ? '0 0 30px rgba(212,175,55,0.5)' : '0 8px 24px rgba(0,0,0,0.4)'
      }}
      style={{
        ...variantStyle,
        ...sizeStyle,
        width: fullWidth ? '100%' : 'auto',
        fontFamily: 'var(--font-montserrat)',
        fontWeight: 600,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        transition: 'all 0.2s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
      className={className}
    >
      {variant === 'gold' && !disabled && (
        <motion.div
          className="absolute inset-0 opacity-0 hover:opacity-100"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
          }}
          animate={{ x: ['-100%', '100%'] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
        />
      )}
      {loading ? (
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-current"
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
            />
          ))}
        </div>
      ) : children}
    </motion.button>
  )
}
