import type { FC } from 'react'
import Indicator from './Indicator'

export interface IndicatorData {
  title: string
  value: number | string
  color?: string
}

interface HeaderComponentProps {
  title: string
  subtitle?: string
  indicators: IndicatorData[]
}

const HeaderComponent: FC<HeaderComponentProps> = ({ title, subtitle, indicators }) => {
  return (
    <header className="mb-8">
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">{title}</h1>
      {subtitle && (
        <p className="text-base sm:text-lg text-gray-300 mb-6">{subtitle}</p>
      )}
      {indicators.length > 0 && (
        <div
          className={`grid gap-4 ${
            indicators.length === 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {indicators.map((indicator) => (
            <Indicator
              key={indicator.title}
              title={indicator.title}
              value={indicator.value}
              color={indicator.color}
            />
          ))}
        </div>
      )}
    </header>
  )
}

export default HeaderComponent
