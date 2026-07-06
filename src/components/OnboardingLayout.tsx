import type { ReactNode } from 'react'
import { ONBOARDING_STEPS } from '../types'

interface OnboardingLayoutProps {
  children: ReactNode
  currentStep: number
}

export default function OnboardingLayout({
  children,
  currentStep,
}: OnboardingLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white text-center mb-6">
            Onboarding
          </h1>
          <div className="flex items-center justify-center gap-2">
            {ONBOARDING_STEPS.map(({ step, title }) => (
              <div key={step} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold transition-colors ${
                    step <= currentStep
                      ? 'bg-white text-indigo-600'
                      : 'bg-white/30 text-white'
                  }`}
                >
                  {step}
                </div>
                {step < ONBOARDING_STEPS.length && (
                  <div
                    className={`w-12 h-1 mx-1 rounded ${
                      step < currentStep ? 'bg-white' : 'bg-white/30'
                    }`}
                  />
                )}
                <span className="sr-only">{title}</span>
              </div>
            ))}
          </div>
          <p className="text-white/80 text-center mt-3 text-sm">
            Step {currentStep} of {ONBOARDING_STEPS.length}:{' '}
            {ONBOARDING_STEPS[currentStep - 1]?.title}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">{children}</div>
      </div>
    </div>
  )
}
