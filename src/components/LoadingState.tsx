'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const messages = [
  "Analyzing your emotional landscape...",
  "Scanning thousands of reviews...",
  "Cross-referencing with your demographic...",
  "Finding characters you'll connect with...",
  "Curating your personalized list...",
  "Almost there — adding personal touches...",
]

export default function LoadingState() {
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % messages.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <div className="relative mb-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="w-20 h-20 rounded-full border-2 border-transparent border-t-midnight-400 border-r-warm-400"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 rounded-full border-2 border-transparent border-t-purple-400 border-l-midnight-300"
        />
        <div className="absolute inset-0 flex items-center justify-center text-2xl">
          🎬
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white mb-3">Finding your perfect matches</h3>

      <AnimatePresence mode="wait">
        <motion.p
          key={messageIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="text-gray-400 text-sm"
        >
          {messages[messageIndex]}
        </motion.p>
      </AnimatePresence>

      <div className="flex gap-1.5 mt-8">
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
            className="w-2 h-2 rounded-full bg-midnight-400"
          />
        ))}
      </div>
    </div>
  )
}
