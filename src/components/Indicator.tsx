import type { FC } from 'react'

interface IndicatorProps {
  title: string
  value: number | string
  color?: string
}

const Indicator: FC<IndicatorProps> = ({ title, value, color = 'text-blue-400' }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg text-center">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className={`text-4xl font-bold ${color}`}>{value}</p>
    </div>
  )
}

export default Indicator
