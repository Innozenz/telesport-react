import type { FC } from 'react'

const Loading: FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
        <p className="text-lg text-gray-300">Chargement...</p>
      </div>
    </div>
  )
}

export default Loading
