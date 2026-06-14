import type { FC } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Line } from 'react-chartjs-2'
import { useCountryData } from '../hooks/useCountryData'
import { calculateTotalMedals, calculateTotalAthletes } from '../services/olympic.service'
import Indicator from '../components/Indicator'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

const CountryDetail: FC = () => {
  const { id } = useParams<{ id: string }>()
  const { country, loading, error } = useCountryData(id ? Number(id) : undefined)

  if (loading) return <Loading />
  if (error || !country) return <ErrorMessage message={error || 'Pays introuvable.'} />

  const totalMedals = calculateTotalMedals(country)
  const totalAthletes = calculateTotalAthletes(country)
  const totalParticipations = country.participations.length

  const evolutionData = {
    labels: country.participations.map((p) => p.year.toString()),
    datasets: [
      {
        label: 'Nombre de médailles',
        data: country.participations.map((p) => p.medalsCount),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.3,
      },
    ],
  }

  const evolutionOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: 'white',
        },
      },
    },
    scales: {
      y: {
        ticks: { color: 'white' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
      },
      x: {
        ticks: { color: 'white' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
      },
    },
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/"
          className="text-blue-400 hover:text-blue-300 underline mb-4 inline-block"
        >
          ← Retour à l'accueil
        </Link>

        <h1 className="text-4xl font-bold mb-8">{country.name}</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Indicator
            title="Participations"
            value={totalParticipations}
            color="text-blue-400"
          />
          <Indicator
            title="Total médailles"
            value={totalMedals}
            color="text-yellow-400"
          />
          <Indicator
            title="Total athlètes"
            value={totalAthletes}
            color="text-green-400"
          />
        </div>

        <div className="bg-gray-800 p-8 rounded-lg shadow-xl mb-4">
          <div style={{ height: '400px' }}>
            <Line data={evolutionData} options={evolutionOptions} />
          </div>
        </div>

        <div className="text-sm text-gray-400">
          <p>Données des {totalParticipations} dernières éditions des Jeux Olympiques</p>
        </div>
      </div>
    </div>
  )
}

export default CountryDetail
