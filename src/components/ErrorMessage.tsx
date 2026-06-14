import type { FC } from 'react'
import { Link } from 'react-router-dom'

interface ErrorMessageProps {
  message: string
}

const ErrorMessage: FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center">
        <p className="text-xl text-red-400 mb-4">{message}</p>
        <Link
          to="/"
          className="text-blue-400 hover:text-blue-300 underline"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  )
}

export default ErrorMessage
