export interface PersonalProfile {
  name: string
  age: string
  email: string
  profilePicture: string
}

export interface PaymentInfo {
  cardNumber: string
  expiryDate: string
  cvv: string
}

export interface AuthState {
  isAuthenticated: boolean
  username: string | null
}

export interface OnboardingState {
  currentStep: number
  isCompleted: boolean
  personalProfile: PersonalProfile
  favoriteSongs: string[]
  paymentInfo: PaymentInfo
}

export const VALID_CREDENTIALS = {
  username: 'user123',
  password: 'password123',
} as const

export const ONBOARDING_STEPS = [
  { step: 1, title: 'Personal Profile', path: '/onboarding/profile' },
  { step: 2, title: 'Favorite Songs', path: '/onboarding/songs' },
  { step: 3, title: 'Payment Info', path: '/onboarding/payment' },
  { step: 4, title: 'Success', path: '/onboarding/success' },
] as const
