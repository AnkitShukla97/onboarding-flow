import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { logout } from '../store/slices/authSlice'
import { resetOnboarding } from '../store/slices/onboardingSlice'

export default function Home() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { username } = useAppSelector((state) => state.auth)
  const { personalProfile, favoriteSongs } = useAppSelector(
    (state) => state.onboarding
  )

  const handleLogout = () => {
    dispatch(logout())
    dispatch(resetOnboarding())
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          {personalProfile.profilePicture && (
            <img
              src={personalProfile.profilePicture}
              alt="Profile"
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-indigo-200"
            />
          )}
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome, {personalProfile.name || username}!
          </h1>
          <p className="text-gray-500 mt-2">
            You have successfully completed the onboarding process.
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              Profile
            </h3>
            <p className="text-gray-800 mt-1">
              {personalProfile.email} &middot; Age {personalProfile.age}
            </p>
          </div>

          {favoriteSongs.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Favorite Songs
              </h3>
              <ul className="mt-1 space-y-1">
                {favoriteSongs.map((song, i) => (
                  <li key={i} className="text-gray-800">
                    {i + 1}. {song}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={handleLogout}
            className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}
