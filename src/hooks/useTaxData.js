import { useState, useEffect } from 'react'
import { fetchCapitalGains } from '../api/capitalGains'
import { fetchHoldings } from '../api/holdings'

export function useTaxData() {
  const [capitalGains, setCapitalGains] = useState(null)
  const [holdings, setHoldings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    Promise.all([fetchCapitalGains(), fetchHoldings()])
      .then(([cgData, holdingsData]) => {
        setCapitalGains(cgData.capitalGains)
      
        const sorted = [...holdingsData].sort(
          (a, b) => Math.abs(b.stcg.gain) - Math.abs(a.stcg.gain)
        )
        setHoldings(sorted)
      })
      .catch((err) => setError(err.message || 'Failed to load data'))
      .finally(() => setLoading(false))
  }, [])

  return { capitalGains, holdings, loading, error }
}
