'use client'
import { motion } from 'framer-motion'
import { UserProfile } from '@/types'
import { User, MapPin, Briefcase } from 'lucide-react'

interface Props {
  data: UserProfile
  onChange: (data: Partial<UserProfile>) => void
  onNext: () => void
}

const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-midnight-400 focus:bg-white/8 transition-all duration-200 appearance-none"
const labelClass = "block text-sm font-medium text-gray-300 mb-2"

export default function DemographicsStep({ data, onChange, onNext }: Props) {
  const isValid = data.age && data.gender && data.occupation

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-midnight-500 to-midnight-700 flex items-center justify-center mx-auto mb-4">
          <User size={28} className="text-white" />
        </div>
        <h2 className="text-2xl font-semibold text-white mb-2">Tell us about yourself</h2>
        <p className="text-gray-400 text-sm">This helps us tailor recommendations to your demographic and life stage</p>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Age</label>
            <select
              className={inputClass}
              value={data.age}
              onChange={e => onChange({ age: e.target.value })}
            >
              <option value="">Select age range</option>
              <option value="under-18">Under 18</option>
              <option value="18-24">18–24</option>
              <option value="25-34">25–34</option>
              <option value="35-44">35–44</option>
              <option value="45-54">45–54</option>
              <option value="55+">55+</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Gender</label>
            <select
              className={inputClass}
              value={data.gender}
              onChange={e => onChange({ gender: e.target.value })}
            >
              <option value="">Select</option>
              <option value="woman">Woman</option>
              <option value="man">Man</option>
              <option value="non-binary">Non-binary</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>
            <Briefcase size={14} className="inline mr-1.5" />
            Occupation / Life Stage
          </label>
          <select
            className={inputClass}
            value={data.occupation}
            onChange={e => onChange({ occupation: e.target.value })}
          >
            <option value="">Select your stage</option>
            <option value="student">Student</option>
            <option value="early-career">Early Career (0–5 years)</option>
            <option value="mid-career">Mid Career (5–15 years)</option>
            <option value="senior-professional">Senior Professional</option>
            <option value="entrepreneur">Entrepreneur / Freelancer</option>
            <option value="parent">Parent / Caregiver</option>
            <option value="retired">Retired</option>
            <option value="career-change">Career Transition</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>
            <MapPin size={14} className="inline mr-1.5" />
            Location (optional)
          </label>
          <input
            type="text"
            className={inputClass}
            placeholder="City, Country — helps with cultural context"
            value={data.location}
            onChange={e => onChange({ location: e.target.value })}
          />
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNext}
        disabled={!isValid}
        className="w-full mt-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-midnight-600 to-midnight-500 hover:from-midnight-500 hover:to-midnight-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-midnight-900/50"
      >
        Continue →
      </motion.button>
    </motion.div>
  )
}
