'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { UserProfile, MoodData, CravingsData, RecommendationsResult } from '@/types'
import StepIndicator from '@/components/StepIndicator'
import DemographicsStep from '@/components/DemographicsStep'
import MoodStep from '@/components/MoodStep'
import CravingsStep from '@/components/CravingsStep'
import LoadingState from '@/components/LoadingState'
import RecommendationsOutput from '@/components/RecommendationsOutput'

type StepName = 'demographics' | 'mood' | 'cravings' | 'loading' | 'results'

const STEP_NAMES = ['About You', 'Your Mood', 'Cravings']
const STEP_MAP: StepName[] = ['demographics', 'mood', 'cravings']

export default function Home() {
  const [step, setStep] = useState<StepName>('demographics')
  const [profile, setProfile] = useState<UserProfile>({ age: '', gender: '', occupation: '', location: '' })
  const [mood, setMood] = useState<MoodData>({ currentMood: '', feelings: '', recentEvents: '', energyLevel: '' })
  const [cravings, setCravings] = useState<CravingsData>({ aspirations: '', escapism: '', preferredGenres: [], contentWarnings: [] })
  const [results, setResults] = useState<RecommendationsResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const currentStepIndex = STEP_MAP.indexOf(step)

  const handleSubmit = async () => {
    setStep('loading')
    setError(null)
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...profile, ...mood, ...cravings }),
      })
      if (!response.ok) throw new Error('Failed to fetch recommendations')
      const data = await response.json()
      setResults(data)
      setStep('results')
    } catch (err) {
      setError('Something went wrong. Please try again.')
      setStep('cravings')
    }
  }

  const handleReset = () => {
    setStep('demographics')
    setProfile({ age: '', gender: '', occupation: '', location: '' })
    setMood({ currentMood: '', feelings: '', recentEvents: '', energyLevel: '' })
    setCravings({ aspirations: '', escapism: '', preferredGenres: [], contentWarnings: [] })
    setResults(null)
    setError(null)
  }

  const isFormStep = step === 'demographics' || step === 'mood' || step === 'cravings'

  return (
    <main className="min-h-screen bg-[#0d0d1a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-midnight-700/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-warm-700/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-3xl" />
      </div>

      {step === 'results' && results ? (
        <div className="relative z-10 px-4 py-12">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-midnight-300 via-white to-warm-300 bg-clip-text text-transparent mb-2">
              Moodflix
            </h1>
            <p className="text-gray-500 text-sm">Entertainment curated for your soul</p>
          </div>
          <RecommendationsOutput result={results} onReset={handleReset} />
        </div>
      ) : (
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="text-5xl font-bold bg-gradient-to-r from-midnight-300 via-white to-warm-300 bg-clip-text text-transparent mb-3">
              Moodflix
            </h1>
            <p className="text-gray-400 text-base max-w-sm mx-auto">
              AI-powered entertainment recommendations tailored to exactly how you feel right now
            </p>
          </motion.div>

          {/* Card */}
          <div className="w-full max-w-lg">
            <div className="gradient-border bg-gradient-to-br from-[#111128] to-[#0d0d1f] rounded-2xl p-8 shadow-2xl shadow-black/50">
              {isFormStep && (
                <StepIndicator currentStep={currentStepIndex} steps={STEP_NAMES} />
              )}

              {error && (
                <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                  {error}
                </div>
              )}

              <AnimatePresence mode="wait">
                {step === 'demographics' && (
                  <DemographicsStep
                    key="demographics"
                    data={profile}
                    onChange={d => setProfile(prev => ({ ...prev, ...d }))}
                    onNext={() => setStep('mood')}
                  />
                )}
                {step === 'mood' && (
                  <MoodStep
                    key="mood"
                    data={mood}
                    onChange={d => setMood(prev => ({ ...prev, ...d }))}
                    onNext={() => setStep('cravings')}
                    onBack={() => setStep('demographics')}
                  />
                )}
                {step === 'cravings' && (
                  <CravingsStep
                    key="cravings"
                    data={cravings}
                    onChange={d => setCravings(prev => ({ ...prev, ...d }))}
                    onSubmit={handleSubmit}
                    onBack={() => setStep('mood')}
                  />
                )}
                {step === 'loading' && <LoadingState key="loading" />}
              </AnimatePresence>
            </div>
          </div>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-center text-xs text-gray-600"
          >
            Powered by Claude AI · Your responses are never stored
          </motion.p>
        </div>
      )}
    </main>
  )
}
