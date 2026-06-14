import { useState, useEffect } from 'react'
import type { Country } from '../models/olympic.model'
import { fetchOlympicsData } from '../services/olympic.service'

interface UseOlympicsDataReturn {
  data: Country[]
  loading: boolean
  error: string | null
}

/**
 * Custom hook pour récupérer toutes les données olympiques.
 * Gère les états de chargement et d'erreur.
 */
export const useOlympicsData = (): UseOlympicsDataReturn => {
  const [data, setData] = useState<Country[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const loadData = async () => {
      try {
        setLoading(true)
        const result = await fetchOlympicsData()
        if (isMounted) {
          setData(result)
          setError(null)
        }
      } catch {
        if (isMounted) {
          setError('Erreur lors du chargement des données olympiques.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [])

  return { data, loading, error }
}
