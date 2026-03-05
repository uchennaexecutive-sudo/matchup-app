'use client'
import { motion } from 'framer-motion'

export function SkeletonCard() {
  return (
    <div className="w-full h-full rounded-card glass-card overflow-hidden relative">
      <div className="skeleton w-full h-full absolute inset-0" />
      <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
        <div className="skeleton h-8 w-40 rounded-lg" />
        <div className="skeleton h-4 w-24 rounded-md" />
        <div className="flex gap-2">
          {[1,2,3].map(i => (
            <div key={i} className="skeleton h-6 w-16 rounded-pill" />
          ))}
        </div>
      </div>
    </div>
  )
}

export function SkeletonMessage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3 px-4"
    >
      <div className="skeleton w-8 h-8 rounded-full flex-shrink-0" />
      <div className="space-y-2 flex-1">
        <div className="skeleton h-10 w-2/3 rounded-2xl" />
        <div className="skeleton h-4 w-20 rounded-md" />
      </div>
    </motion.div>
  )
}
