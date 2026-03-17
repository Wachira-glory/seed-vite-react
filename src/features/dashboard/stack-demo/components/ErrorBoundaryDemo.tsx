import { useState } from 'react'

export function ErrorBoundaryDemo() {
  const [shouldError, setShouldError] = useState(false)

  if (shouldError) {
    throw new Error('This is a test error thrown from the ErrorBoundaryDemo component!')
  }

  return (
    <div>
      <button
        onClick={() => setShouldError(true)}
        className="w-full py-2 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors focus:ring-4 focus:ring-red-200"
      >
        Throw Test Error
      </button>
    </div>
  )
}
