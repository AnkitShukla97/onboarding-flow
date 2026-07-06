import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type {
  OnboardingState,
  PersonalProfile,
  PaymentInfo,
} from '../../types'
import {
  ONBOARDING_KEY,
  loadFromStorage,
  saveToStorage,
} from '../../utils/localStorage'

const defaultState: OnboardingState = {
  currentStep: 1,
  isCompleted: false,
  personalProfile: {
    name: '',
    age: '',
    email: '',
    profilePicture: '',
  },
  favoriteSongs: [''],
  paymentInfo: {
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  },
}

const initialState: OnboardingState =
  loadFromStorage<OnboardingState>(ONBOARDING_KEY) ?? defaultState

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload
      saveToStorage(ONBOARDING_KEY, state)
    },
    updatePersonalProfile: (state, action: PayloadAction<PersonalProfile>) => {
      state.personalProfile = action.payload
      saveToStorage(ONBOARDING_KEY, state)
    },
    updateFavoriteSongs: (state, action: PayloadAction<string[]>) => {
      state.favoriteSongs = action.payload
      saveToStorage(ONBOARDING_KEY, state)
    },
    updatePaymentInfo: (state, action: PayloadAction<PaymentInfo>) => {
      state.paymentInfo = action.payload
      saveToStorage(ONBOARDING_KEY, state)
    },
    completeOnboarding: (state) => {
      state.isCompleted = true
      state.currentStep = 4
      saveToStorage(ONBOARDING_KEY, state)
    },
    resetOnboarding: () => {
      saveToStorage(ONBOARDING_KEY, defaultState)
      return defaultState
    },
  },
})

export const {
  setCurrentStep,
  updatePersonalProfile,
  updateFavoriteSongs,
  updatePaymentInfo,
  completeOnboarding,
  resetOnboarding,
} = onboardingSlice.actions

export default onboardingSlice.reducer
