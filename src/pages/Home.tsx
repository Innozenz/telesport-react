import type { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import { Pie } from 'react-chartjs-2'
import { useOlympicsData } from '../hooks/useOlympicsData'
import { calculateTotalMedals, getUniqueGamesCount } from '../services/olympic.service'
import type { IndicatorData } from '../components/HeaderComponent'
import HeaderComponent from '../components/HeaderComponent'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

const CHART_COLORS = {
  backgrounds: [
    'rgba(255, 99, 132, 0.6)',
    'rgba(54, 162, 235, 0.6)',
    'rgba(255, 206, 86, 0.6)',
    'rgba(75, 192, 192, 0.6)',
    'rgba(153, 102, 255, 0.6)',
  ],
  borders: [
    'rgba(255, 99, 132, 1)',
    'rgba(54, 162, 235, 1)',
    'rgba(255, 206, 86, 1)',
    'rgba(75, 192, 192, 1)',
    'rgba(153, 102, 255, 1)',
  ],
}

const Home: FC = () => {
  const { data, loading, error } = useOlympicsData()
  const navigate = useNavigate()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />
  if (data.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p className="text-xl text-gray-400">Aucune donnée disponible.</p>
      </div>
    )
  }

  const indicators: IndicatorData[] = [
    { title: 'Pays participants', value: data.length, color: 'text-blue-400' },
    { title: 'Éditions des JO', value: getUniqueGamesCount(data), color: 'text-green-400' },
  ]

  const chartData = {
    labels: data.map((country) => country.name),
    datasets: [
      {
        label: 'Total des médailles',
        data: data.map((country) => calculateTotalMedals(country)),
        backgroundColor: CHART_COLORS.backgrounds,
        borderColor: CHART_COLORS.borders,
        borderWidth: 1,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    onClick: (_event: unknown, elements: { index: number }[]) => {
      if (elements.length > 0) {
        const index = elements[0].index
        const country = data[index]
        navigate(`/country/${country.id}`)
      }
    },
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: 'white',
        },
      },
    },
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <HeaderComponent
          title="Historique des Jeux Olympiques"
          subtitle="Explorez les performances des pays au fil des années."
          indicators={indicators}
        />

        <div className="bg-gray-800 p-4 sm:p-6 lg:p-8 rounded-lg shadow-xl mb-4">
          <div className="h-64 sm:h-80 lg:h-96" role="img" aria-label="Graphique en secteurs du nombre total de médailles par pays">
            <Pie data={chartData} options={chartOptions} />
          </div>
        </div>

        <p className="text-sm text-gray-400">
          Cliquez sur un pays pour voir ses détails
        </p>
      </div>
    </div>
  )
}

export default Home
