import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../store/hooks'
import { completeOnboarding } from '../../store/slices/onboardingSlice'
import OnboardingLayout from '../../components/OnboardingLayout'

export default function Success() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(completeOnboarding())
  }, [dispatch])

  return (
    <OnboardingLayout currentStep={4}>
      <div className="text-center py-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Onboarding Complete!
        </h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Congratulations! You have successfully completed all onboarding steps.
          Your profile is all set up and ready to go.
        </p>

        <button
          onClick={() => navigate('/home')}
          className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Go to Home
        </button>
      </div>
    </OnboardingLayout>
  )
}
