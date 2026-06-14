import { useState, useEffect } from 'react'
import type { Country } from '../models/olympic.model'
import { fetchCountryById } from '../services/olympic.service'

interface UseCountryDataReturn {
  country: Country | null
  loading: boolean
  error: string | null
}

/**
 * Custom hook pour récupérer les données d'un pays par son identifiant.
 * Gère les états de chargement et d'erreur, y compris le cas où le pays n'est pas trouvé.
 */
export const useCountryData = (id: number | undefined): UseCountryDataReturn => {
  const [country, setCountry] = useState<Country | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (id === undefined || isNaN(id)) {
      setError('Identifiant de pays invalide.')
      setLoading(false)
      return
    }

    let isMounted = true

    const loadCountry = async () => {
      try {
        setLoading(true)
        const result = await fetchCountryById(id)
        if (isMounted) {
          if (result) {
            setCountry(result)
            setError(null)
          } else {
            setError(`Aucun pays trouvé avec l'identifiant ${id}.`)
          }
        }
      } catch {
        if (isMounted) {
          setError('Erreur lors du chargement des données du pays.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadCountry()

    return () => {
      isMounted = false
    }
  }, [id])

  return { country, loading, error }
}
