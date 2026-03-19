'use client'
import { motion } from 'framer-motion'
import { CravingsData } from '@/types'
import { Sparkles } from 'lucide-react'

interface Props {
  data: CravingsData
  onChange: (data: Partial<CravingsData>) => void
  onSubmit: () => void
  onBack: () => void
}

const genres = [
  'Drama', 'Comedy', 'Thriller', 'Romance', 'Sci-Fi', 'Fantasy',
  'Horror', 'Mystery', 'Action', 'Documentary', 'Historical', 'Philosophical',
  'Coming-of-Age', 'Slice of Life', 'Adventure', 'Biography'
]

const contentWarnings = [
  'Violence', 'Explicit language', 'Sexual content', 'Substance use',
  'Dark themes', 'Trauma', 'Grief', 'Jumpscares'
]

const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-purple-400 focus:bg-white/8 transition-all duration-200"

export default function CravingsStep({ data, onChange, onSubmit, onBack }: Props) {
  const toggleGenre = (genre: string) => {
    const current = data.preferredGenres || []
    onChange({
      preferredGenres: current.includes(genre)
        ? current.filter(g => g !== genre)
        : [...current, genre]
    })
  }

  const toggleWarning = (warning: string) => {
    const current = data.contentWarnings || []
    onChange({
      contentWarnings: current.includes(warning)
        ? current.filter(w => w !== warning)
        : [...current, warning]
    })
  }

  const isValid = data.aspirations

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-800 flex items-center justify-center mx-auto mb-4">
          <Sparkles size={28} className="text-white" />
        </div>
        <h2 className="text-2xl font-semibold text-white mb-2">What are you craving?</h2>
        <p className="text-gray-400 text-sm">Tell us what you want to feel after watching or reading</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            What do you want from this experience? *
          </label>
          <textarea
            className={`${inputClass} resize-none h-24`}
            placeholder="I want to feel inspired, I want to escape reality, I want to cry it out, I want to laugh, I want to feel less alone..."
            value={data.aspirations}
            onChange={e => onChange({ aspirations: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Looking for escapism or reality? (optional)
          </label>
          <textarea
            className={`${inputClass} resize-none h-16`}
            placeholder="Do you want something grounded in real life, or a complete fantasy escape?"
            value={data.escapism}
            onChange={e => onChange({ escapism: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">Genres you enjoy (pick any)</label>
          <div className="flex flex-wrap gap-2">
            {genres.map(genre => (
              <motion.button
                key={genre}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleGenre(genre)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                  (data.preferredGenres || []).includes(genre)
                    ? 'border-purple-400 bg-purple-500/25 text-purple-300'
                    : 'border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {genre}
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Content to avoid (optional)</label>
          <div className="flex flex-wrap gap-2">
            {contentWarnings.map(warning => (
              <motion.button
                key={warning}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleWarning(warning)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                  (data.contentWarnings || []).includes(warning)
                    ? 'border-red-400 bg-red-500/20 text-red-300'
                    : 'border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {warning}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-8">
        <button
          onClick={onBack}
          className="px-6 py-4 rounded-xl font-semibold text-gray-400 bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-200"
        >
          ← Back
        </button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onSubmit}
          disabled={!isValid}
          className="flex-1 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-midnight-600 hover:from-purple-500 hover:to-midnight-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-purple-900/30"
        >
          ✨ Get My Recommendations
        </motion.button>
      </div>
    </motion.div>
  )
}
