export const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(n)

export const formatPrice = (n) => {
  if (n === 0) return '₹0.00'
  if (Math.abs(n) < 0.0001) return `₹${n.toExponential(2)}`
  if (Math.abs(n) < 1) return `₹${n.toFixed(6)}`
  return `₹${formatINR(n)}`
}

export const formatHolding = (n) => {
  if (Math.abs(n) < 1e-10) return n.toExponential(2)
  if (Math.abs(n) < 0.001) return n.toFixed(8)
  return n.toLocaleString('en-IN', { maximumFractionDigits: 6 })
}

export const formatGain = (gain) => {
  const abs = Math.abs(gain)
  const sign = gain < 0 ? '-' : ''
  return `${sign}₹${formatINR(abs)}`
}

/**
 * Compute after-harvesting capital gains by applying selected holdings' gains.
 * Rules:
 *  - stcg.gain > 0  → add to stcg.profits
 *  - stcg.gain < 0  → add abs to stcg.losses
 *  - ltcg.gain > 0  → add to ltcg.profits
 *  - ltcg.gain < 0  → add abs to ltcg.losses
 */
export const computeAfterGains = (baseGains, selectedHoldings) => {
  let stcgProfits = baseGains.stcg.profits
  let stcgLosses = baseGains.stcg.losses
  let ltcgProfits = baseGains.ltcg.profits
  let ltcgLosses = baseGains.ltcg.losses

  for (const holding of selectedHoldings) {
    if (holding.stcg.gain > 0) stcgProfits += holding.stcg.gain
    else if (holding.stcg.gain < 0) stcgLosses += Math.abs(holding.stcg.gain)

    if (holding.ltcg.gain > 0) ltcgProfits += holding.ltcg.gain
    else if (holding.ltcg.gain < 0) ltcgLosses += Math.abs(holding.ltcg.gain)
  }

  return {
    stcg: { profits: stcgProfits, losses: stcgLosses },
    ltcg: { profits: ltcgProfits, losses: ltcgLosses },
  }
}

export const computeRealised = (gains) => {
  const stcgNet = gains.stcg.profits - gains.stcg.losses
  const ltcgNet = gains.ltcg.profits - gains.ltcg.losses
  return stcgNet + ltcgNet
}
