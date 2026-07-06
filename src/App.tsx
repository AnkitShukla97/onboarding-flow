import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAppSelector } from './store/hooks'
import ProtectedRoute from './components/ProtectedRoute'
import OnboardingGuard from './components/OnboardingGuard'
import Login from './pages/Login'
import Home from './pages/Home'
import PersonalProfile from './pages/onboarding/PersonalProfile'
import FavoriteSongs from './pages/onboarding/FavoriteSongs'
import PaymentInfo from './pages/onboarding/PaymentInfo'
import Success from './pages/onboarding/Success'

function RootRedirect() {
  const { isAuthenticated } = useAppSelector((state) => state.auth)
  const { isCompleted, currentStep } = useAppSelector(
    (state) => state.onboarding
  )

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (isCompleted) {
    return <Navigate to="/home" replace />
  }

  const stepPaths = [
    '/onboarding/profile',
    '/onboarding/songs',
    '/onboarding/payment',
    '/onboarding/success',
  ]

  return <Navigate to={stepPaths[currentStep - 1] ?? '/onboarding/profile'} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/onboarding/profile"
          element={
            <ProtectedRoute>
              <OnboardingGuard>
                <PersonalProfile />
              </OnboardingGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/onboarding/songs"
          element={
            <ProtectedRoute>
              <OnboardingGuard>
                <FavoriteSongs />
              </OnboardingGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/onboarding/payment"
          element={
            <ProtectedRoute>
              <OnboardingGuard>
                <PaymentInfo />
              </OnboardingGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/onboarding/success"
          element={
            <ProtectedRoute>
              <Success />
            </ProtectedRoute>
          }
        />

        <Route
          path="/home"
          element={
            <ProtectedRoute requireOnboardingComplete>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
