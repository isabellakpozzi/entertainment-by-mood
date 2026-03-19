'use client'
import { motion } from 'framer-motion'
import { Recommendation } from '@/types'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

interface Props {
  rec: Recommendation
  index: number
  accentColor: string
}

export default function RecommendationCard({ rec, index, accentColor }: Props) {
  const [expanded, setExpanded] = useState(false)

  const accentStyles: Record<string, string> = {
    movie: 'from-midnight-600/30 to-midnight-900/30 border-midnight-500/30',
    book: 'from-warm-600/20 to-warm-900/30 border-warm-500/30',
    tv: 'from-purple-600/20 to-purple-900/30 border-purple-500/30',
  }

  const tagStyles: Record<string, string> = {
    movie: 'bg-midnight-500/30 text-midnight-300 border border-midnight-400/30',
    book: 'bg-warm-500/25 text-warm-300 border border-warm-400/30',
    tv: 'bg-purple-500/25 text-purple-300 border border-purple-400/30',
  }

  const buttonStyles: Record<string, string> = {
    movie: 'text-midnight-400 hover:text-midnight-300',
    book: 'text-warm-400 hover:text-warm-300',
    tv: 'text-purple-400 hover:text-purple-300',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`rounded-2xl border bg-gradient-to-br p-5 ${accentStyles[accentColor]} hover:scale-[1.01] transition-transform duration-200`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h4 className="text-white font-semibold text-lg leading-tight">{rec.title}</h4>
            {rec.year && (
              <span className="text-gray-500 text-sm">({rec.year})</span>
            )}
          </div>
          {rec.creator && (
            <p className="text-gray-400 text-sm">{rec.creator}</p>
          )}
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap ${tagStyles[accentColor]}`}>
          {rec.genre}
        </span>
      </div>

      <div className="bg-black/20 rounded-xl p-4 mb-3">
        <p className="text-sm text-gray-200 leading-relaxed italic">
          &quot;{rec.emotionalInvocation}&quot;
        </p>
      </div>

      <p className="text-gray-300 text-sm leading-relaxed mb-3">
        {rec.personalizedExplanation}
      </p>

      <button
        onClick={() => setExpanded(!expanded)}
        className={`flex items-center gap-1 text-xs font-medium transition-colors ${buttonStyles[accentColor]}`}
      >
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        {expanded ? 'Show less' : 'Why this was chosen for you'}
      </button>

      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-3 pt-3 border-t border-white/10"
        >
          <p className="text-gray-400 text-sm leading-relaxed">
            {rec.whySuggested}
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}
