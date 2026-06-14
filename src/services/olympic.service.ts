import type { Country } from '../models/olympic.model'
import { olympicsData } from '../data/olympics.data'

/**
 * Simule un appel API pour récupérer les données olympiques.
 * Prêt à être remplacé par un vrai appel fetch/axios vers une API REST.
 */
export const fetchOlympicsData = (): Promise<Country[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(olympicsData)
    }, 500)
  })
}

/**
 * Récupère un pays par son identifiant.
 */
export const fetchCountryById = (id: number): Promise<Country | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const country = olympicsData.find((c) => c.id === id)
      resolve(country)
    }, 300)
  })
}

/**
 * Calcule le total de médailles d'un pays.
 */
export const calculateTotalMedals = (country: Country): number => {
  return country.participations.reduce((sum, p) => sum + p.medalsCount, 0)
}

/**
 * Calcule le total d'athlètes d'un pays.
 */
export const calculateTotalAthletes = (country: Country): number => {
  return country.participations.reduce((sum, p) => sum + p.athleteCount, 0)
}

/**
 * Retourne le nombre d'éditions des JO uniques dans les données.
 */
export const getUniqueGamesCount = (countries: Country[]): number => {
  const years = new Set<number>()
  countries.forEach((country) => {
    country.participations.forEach((p) => {
      years.add(p.year)
    })
  })
  return years.size
}
