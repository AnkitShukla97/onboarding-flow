const AUTH_KEY = 'onboarding_auth'
const ONBOARDING_KEY = 'onboarding_state'

export function loadFromStorage<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(key)
    return item ? (JSON.parse(item) as T) : null
  } catch {
    return null
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function removeFromStorage(key: string): void {
  localStorage.removeItem(key)
}

export { AUTH_KEY, ONBOARDING_KEY }
