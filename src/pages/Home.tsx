import type { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import { Pie } from 'react-chartjs-2'
import { useOlympicsData } from '../hooks/useOlympicsData'
import { calculateTotalMedals, getUniqueGamesCount } from '../services/olympic.service'
import Indicator from '../components/Indicator'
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

  const totalParticipatingCountries = data.length
  const totalGamesEditions = getUniqueGamesCount(data)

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
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          Historique des Jeux Olympiques - TéléSport
        </h1>

        <div className="mb-8">
          <p className="text-lg">
            Bienvenue sur la page dédiée à l'historique des Jeux Olympiques.
            Explorez les performances des pays au fil des années.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Indicator
            title="Pays participants"
            value={totalParticipatingCountries}
            color="text-blue-400"
          />
          <Indicator
            title="Éditions des JO"
            value={totalGamesEditions}
            color="text-green-400"
          />
        </div>

        <div className="bg-gray-800 p-8 rounded-lg shadow-xl mb-4">
          <div style={{ height: '400px' }}>
            <Pie data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="text-sm text-gray-400">
          <p>Cliquez sur un pays pour voir ses détails</p>
        </div>
      </div>
    </div>
  )
}

export default Home
