import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'

interface ProtectedRouteProps {
  children: ReactNode
  requireOnboardingComplete?: boolean
}

export default function ProtectedRoute({
  children,
  requireOnboardingComplete = false,
}: ProtectedRouteProps) {
  const { isAuthenticated } = useAppSelector((state) => state.auth)
  const { isCompleted } = useAppSelector((state) => state.onboarding)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (requireOnboardingComplete && !isCompleted) {
    return <Navigate to="/onboarding/profile" replace />
  }

  return <>{children}</>
}
