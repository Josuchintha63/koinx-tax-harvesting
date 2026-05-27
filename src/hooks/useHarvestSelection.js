import { useState, useMemo } from 'react'
import { computeAfterGains, computeRealised } from '../utils/formatters'

export function useHarvestSelection(capitalGains, holdings) {
  const [selectedIndices, setSelectedIndices] = useState(new Set())

  const toggleRow = (index) => {
    setSelectedIndices((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  const toggleAll = (visibleHoldings) => {
    const visibleIndices = visibleHoldings.map((_, i) => i)
    const allSelected = visibleIndices.every((i) => selectedIndices.has(i))

    setSelectedIndices((prev) => {
      const next = new Set(prev)
      if (allSelected) {
        visibleIndices.forEach((i) => next.delete(i))
      } else {
        visibleIndices.forEach((i) => next.add(i))
      }
      return next
    })
  }

  const isAllSelected = (visibleHoldings) =>
    visibleHoldings.length > 0 &&
    visibleHoldings.every((_, i) => selectedIndices.has(i))

  const isSomeSelected = (visibleHoldings) =>
    visibleHoldings.some((_, i) => selectedIndices.has(i)) &&
    !isAllSelected(visibleHoldings)

  const afterGains = useMemo(() => {
    if (!capitalGains || holdings.length === 0) return capitalGains
    const selectedHoldings = [...selectedIndices].map((i) => holdings[i]).filter(Boolean)
    return computeAfterGains(capitalGains, selectedHoldings)
  }, [capitalGains, holdings, selectedIndices])

  const preRealised = capitalGains ? computeRealised(capitalGains) : 0
  const postRealised = afterGains ? computeRealised(afterGains) : 0
  const savings = preRealised > postRealised ? preRealised - postRealised : null

  return {
    selectedIndices,
    toggleRow,
    toggleAll,
    isAllSelected,
    isSomeSelected,
    afterGains,
    savings,
  }
}
