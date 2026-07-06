import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  setCurrentStep,
  updatePaymentInfo,
} from '../../store/slices/onboardingSlice'
import OnboardingLayout from '../../components/OnboardingLayout'
import type { PaymentInfo } from '../../types'

export default function PaymentInfo() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { paymentInfo } = useAppSelector((state) => state.onboarding)

  const [formData, setFormData] = useState<PaymentInfo>(paymentInfo)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4)
    if (digits.length >= 2) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`
    }
    return digits
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    let formatted = value

    if (name === 'cardNumber') formatted = formatCardNumber(value)
    if (name === 'expiryDate') formatted = formatExpiry(value)
    if (name === 'cvv') formatted = value.replace(/\D/g, '').slice(0, 4)

    setFormData((prev) => ({ ...prev, [name]: formatted }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}
    const cardDigits = formData.cardNumber.replace(/\s/g, '')

    if (!cardDigits) newErrors.cardNumber = 'Card number is required'
    else if (cardDigits.length < 16)
      newErrors.cardNumber = 'Card number must be 16 digits'

    if (!formData.expiryDate) newErrors.expiryDate = 'Expiry date is required'
    else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate))
      newErrors.expiryDate = 'Use MM/YY format'

    if (!formData.cvv) newErrors.cvv = 'CVV is required'
    else if (formData.cvv.length < 3) newErrors.cvv = 'CVV must be 3-4 digits'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (validate()) {
      dispatch(updatePaymentInfo(formData))
      dispatch(setCurrentStep(4))
      navigate('/onboarding/success')
    }
  }

  return (
    <OnboardingLayout currentStep={3}>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Payment Information
      </h2>
      <p className="text-gray-500 mb-6">
        Enter your card details to complete setup.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Card Number
          </label>
          <input
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            placeholder="1234 5678 9012 3456"
          />
          {errors.cardNumber && (
            <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expiry Date
            </label>
            <input
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              placeholder="MM/YY"
            />
            {errors.expiryDate && (
              <p className="text-red-500 text-sm mt-1">{errors.expiryDate}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CVV
            </label>
            <input
              name="cvv"
              type="password"
              value={formData.cvv}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              placeholder="123"
            />
            {errors.cvv && (
              <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>
            )}
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <button
            type="button"
            onClick={() => {
              dispatch(setCurrentStep(2))
              navigate('/onboarding/songs')
            }}
            className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
          >
            Back
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Next
          </button>
        </div>
      </form>
    </OnboardingLayout>
  )
}
