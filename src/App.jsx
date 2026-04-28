import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'https://xcountries-backend.labs.crio.do/all'

function App() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function loadCountries() {
      setLoading(true)
      setFetchError(null)

      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const data = await response.json()
        if (!cancelled) {
          setCountries(Array.isArray(data) ? data : [])
        }
      } catch (error) {
        console.error('Error fetching data: ', error)
        if (!cancelled) {
          setFetchError(
            error instanceof Error ? error.message : 'Unknown error',
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadCountries()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Countries</h1>
      </header>

      {loading && <p className="app__status">Loading countries…</p>}

      {fetchError && !loading && (
        <p className="app__status app__status--error" role="alert">
          Something went wrong while loading countries. Please try again later.
        </p>
      )}

      {!loading && !fetchError && (
        <ul className="country-grid">
          {countries.map((country) => (
            <li key={country.abbr} className="country-card">
              <img
                className="country-card__flag"
                src={country.flag}
                alt={`Flag of ${country.name}`}
                loading="lazy"
                width={320}
                height={213}
              />
              <span className="country-card__name">{country.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
