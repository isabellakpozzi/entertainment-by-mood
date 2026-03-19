'use client'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface Props {
  currentStep: number
  steps: string[]
}

export default function StepIndicator({ currentStep, steps }: Props) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep
        const isCurrent = index === currentStep
        return (
          <div key={step} className="flex items-center">
            <motion.div
              initial={false}
              animate={{
                scale: isCurrent ? 1.1 : 1,
                backgroundColor: isCompleted ? '#7c5ef8' : isCurrent ? '#ff7d27' : '#2a2a4a',
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors"
            >
              {isCompleted ? (
                <Check size={14} className="text-white" />
              ) : (
                <span className={isCurrent ? 'text-white' : 'text-gray-500'}>{index + 1}</span>
              )}
            </motion.div>
            {index < steps.length - 1 && (
              <div
                className={`w-12 h-0.5 mx-1 transition-colors duration-500 ${
                  isCompleted ? 'bg-midnight-600' : 'bg-gray-700'
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
