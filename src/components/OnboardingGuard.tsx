import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'

interface OnboardingGuardProps {
  children: ReactNode
}

export default function OnboardingGuard({ children }: OnboardingGuardProps) {
  const { isCompleted } = useAppSelector((state) => state.onboarding)

  if (isCompleted) {
    return <Navigate to="/home" replace />
  }

  return <>{children}</>
}
