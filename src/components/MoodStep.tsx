'use client'
import { motion } from 'framer-motion'
import { MoodData } from '@/types'
import { Heart } from 'lucide-react'

interface Props {
  data: MoodData
  onChange: (data: Partial<MoodData>) => void
  onNext: () => void
  onBack: () => void
}

const moods = [
  { emoji: '😔', label: 'Melancholy', value: 'melancholy' },
  { emoji: '😤', label: 'Frustrated', value: 'frustrated' },
  { emoji: '😰', label: 'Anxious', value: 'anxious' },
  { emoji: '😐', label: 'Numb', value: 'numb' },
  { emoji: '😌', label: 'Peaceful', value: 'peaceful' },
  { emoji: '🤔', label: 'Reflective', value: 'reflective' },
  { emoji: '😊', label: 'Content', value: 'content' },
  { emoji: '🔥', label: 'Motivated', value: 'motivated' },
  { emoji: '🥰', label: 'Romantic', value: 'romantic' },
  { emoji: '😴', label: 'Exhausted', value: 'exhausted' },
  { emoji: '🌟', label: 'Inspired', value: 'inspired' },
  { emoji: '😢', label: 'Grieving', value: 'grieving' },
]

const energyLevels = ['Very Low', 'Low', 'Medium', 'High', 'Very High']

const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-warm-400 focus:bg-white/8 transition-all duration-200"

export default function MoodStep({ data, onChange, onNext, onBack }: Props) {
  const isValid = data.currentMood && data.feelings

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-warm-500 to-warm-700 flex items-center justify-center mx-auto mb-4">
          <Heart size={28} className="text-white" />
        </div>
        <h2 className="text-2xl font-semibold text-white mb-2">How are you feeling?</h2>
        <p className="text-gray-400 text-sm">Be honest — the more you share, the better your recommendations</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">Your current mood</label>
          <div className="grid grid-cols-4 gap-2">
            {moods.map(mood => (
              <motion.button
                key={mood.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onChange({ currentMood: mood.value })}
                className={`flex flex-col items-center gap-1 py-3 rounded-xl border text-xs font-medium transition-all duration-200 ${
                  data.currentMood === mood.value
                    ? 'border-warm-400 bg-warm-500/20 text-warm-300'
                    : 'border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white'
                }`}
              >
                <span className="text-xl">{mood.emoji}</span>
                <span>{mood.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Tell us more about how you feel</label>
          <textarea
            className={`${inputClass} resize-none h-28`}
            placeholder="What's been on your mind? What emotions are you experiencing? Don't hold back..."
            value={data.feelings}
            onChange={e => onChange({ feelings: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Anything specific going on? (optional)</label>
          <textarea
            className={`${inputClass} resize-none h-20`}
            placeholder="A recent breakup, work stress, celebrating something, feeling lost..."
            value={data.recentEvents}
            onChange={e => onChange({ recentEvents: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">Energy level right now</label>
          <div className="flex gap-2">
            {energyLevels.map(level => (
              <button
                key={level}
                onClick={() => onChange({ energyLevel: level })}
                className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-all duration-200 ${
                  data.energyLevel === level
                    ? 'border-midnight-400 bg-midnight-500/30 text-midnight-300'
                    : 'border-white/10 bg-white/5 text-gray-500 hover:text-gray-300'
                }`}
              >
                {level}
              </button>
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
          onClick={onNext}
          disabled={!isValid}
          className="flex-1 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-warm-600 to-warm-500 hover:from-warm-500 hover:to-warm-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-warm-900/30"
        >
          Continue →
        </motion.button>
      </div>
    </motion.div>
  )
}
