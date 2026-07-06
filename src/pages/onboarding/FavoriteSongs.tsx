import { useNavigate } from 'react-router-dom'
import { Formik, Form, Field, FieldArray } from 'formik'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  setCurrentStep,
  updateFavoriteSongs,
} from '../../store/slices/onboardingSlice'
import OnboardingLayout from '../../components/OnboardingLayout'

interface SongsFormValues {
  songs: string[]
}

export default function FavoriteSongs() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { favoriteSongs } = useAppSelector((state) => state.onboarding)

  const initialValues: SongsFormValues = {
    songs: favoriteSongs.length > 0 ? favoriteSongs : [''],
  }

  const validate = (values: SongsFormValues) => {
    const errors: { songs?: string } = {}
    const filledSongs = values.songs.filter((s) => s.trim() !== '')
    if (filledSongs.length === 0) {
      errors.songs = 'Add at least one favorite song'
    }
    return errors
  }

  const handleSubmit = (values: SongsFormValues) => {
    const filledSongs = values.songs.filter((s) => s.trim() !== '')
    dispatch(updateFavoriteSongs(filledSongs))
    dispatch(setCurrentStep(3))
    navigate('/onboarding/payment')
  }

  return (
    <OnboardingLayout currentStep={2}>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Favorite Songs</h2>
      <p className="text-gray-500 mb-6">
        Add your favorite songs. You can add as many as you like.
      </p>

      <Formik
        initialValues={initialValues}
        validate={validate}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ values, errors }) => (
          <Form className="space-y-4">
            <FieldArray name="songs">
              {({ push, remove }) => (
                <>
                  {values.songs.map((_, index) => (
                    <div key={index} className="flex gap-2">
                      <Field
                        name={`songs.${index}`}
                        placeholder={`Song ${index + 1}`}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                      />
                      {values.songs.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => push('')}
                    className="w-full py-3 border-2 border-dashed border-indigo-300 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-medium"
                  >
                    + Add Another Song
                  </button>
                </>
              )}
            </FieldArray>

            {errors.songs && (
              <p className="text-red-500 text-sm">{errors.songs}</p>
            )}

            <div className="flex justify-between mt-8">
              <button
                type="button"
                onClick={() => {
                  dispatch(setCurrentStep(1))
                  navigate('/onboarding/profile')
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
          </Form>
        )}
      </Formik>
    </OnboardingLayout>
  )
}
