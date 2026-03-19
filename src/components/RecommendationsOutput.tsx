'use client'
import { motion } from 'framer-motion'
import { RecommendationsResult } from '@/types'
import RecommendationCard from './RecommendationCard'
import { Film, BookOpen, Tv, RotateCcw } from 'lucide-react'

interface Props {
  result: RecommendationsResult
  onReset: () => void
}

interface SectionProps {
  title: string
  icon: React.ReactNode
  items: RecommendationsResult['movies']
  accentColor: string
  gradientClass: string
}

function Section({ title, icon, items, accentColor, gradientClass }: SectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <div className={`flex items-center gap-3 mb-6 pb-3 border-b border-white/10`}>
        <div className={`w-10 h-10 rounded-xl ${gradientClass} flex items-center justify-center`}>
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </div>
      <div className="space-y-4">
        {items.map((rec, i) => (
          <RecommendationCard key={rec.title} rec={rec} index={i} accentColor={accentColor} />
        ))}
      </div>
    </motion.div>
  )
}

export default function RecommendationsOutput({ result, onReset }: Props) {
  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-400 mb-4">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Recommendations ready
        </div>
        <h2 className="text-3xl font-bold text-white mb-3">
          Your Personalized List
        </h2>
        <div className="max-w-lg mx-auto bg-gradient-to-r from-midnight-900/60 to-warm-900/30 border border-white/10 rounded-2xl p-4">
          <p className="text-gray-300 text-sm leading-relaxed italic">
            {result.personalNote}
          </p>
        </div>
      </motion.div>

      <Section
        title="Movies"
        icon={<Film size={18} className="text-midnight-300" />}
        items={result.movies}
        accentColor="movie"
        gradientClass="bg-gradient-to-br from-midnight-600 to-midnight-800"
      />

      <Section
        title="Books"
        icon={<BookOpen size={18} className="text-warm-300" />}
        items={result.books}
        accentColor="book"
        gradientClass="bg-gradient-to-br from-warm-600 to-warm-800"
      />

      <Section
        title="TV Series"
        icon={<Tv size={18} className="text-purple-300" />}
        items={result.tvSeries}
        accentColor="tv"
        gradientClass="bg-gradient-to-br from-purple-600 to-purple-800"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center mt-8 pb-16"
      >
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-gray-400 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200"
        >
          <RotateCcw size={14} />
          Start over with a new mood
        </button>
      </motion.div>
    </div>
  )
}
