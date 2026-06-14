import type { FC } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Line } from 'react-chartjs-2'
import { useCountryData } from '../hooks/useCountryData'
import { calculateTotalMedals, calculateTotalAthletes } from '../services/olympic.service'
import type { IndicatorData } from '../components/HeaderComponent'
import HeaderComponent from '../components/HeaderComponent'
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

  const indicators: IndicatorData[] = [
    { title: 'Participations', value: totalParticipations, color: 'text-blue-400' },
    { title: 'Total médailles', value: totalMedals, color: 'text-yellow-400' },
    { title: 'Total athlètes', value: totalAthletes, color: 'text-green-400' },
  ]

  const sortedParticipations = [...country.participations].sort((a, b) => a.year - b.year)

  const evolutionData = {
    labels: sortedParticipations.map((p) => p.year.toString()),
    datasets: [
      {
        label: 'Nombre de médailles',
        data: sortedParticipations.map((p) => p.medalsCount),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        fill: true,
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
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center text-blue-400 hover:text-blue-300 underline mb-6"
          aria-label="Retour à la page d'accueil"
        >
          ← Retour à l'accueil
        </Link>

        <HeaderComponent
          title={country.name}
          indicators={indicators}
        />

        <div className="bg-gray-800 p-4 sm:p-6 lg:p-8 rounded-lg shadow-xl mb-4">
          <div className="h-64 sm:h-80 lg:h-96" role="img" aria-label={`Graphique d'évolution des médailles de ${country.name}`}>
            <Line data={evolutionData} options={evolutionOptions} />
          </div>
        </div>

        <p className="text-sm text-gray-400">
          Données des {totalParticipations} dernières éditions des Jeux Olympiques
        </p>
      </div>
    </div>
  )
}

export default CountryDetail
