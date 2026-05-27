import { useState } from 'react'
import { Checkbox } from '../ui/Checkbox'
import { HoldingsRow } from './HoldingsRow'
import './HoldingsTable.css'

const DEFAULT_VISIBLE = 8

export function HoldingsTable({ holdings, selectedIndices, onToggleRow, onToggleAll }) {
  const [showAll, setShowAll] = useState(false)

  const visibleHoldings = showAll ? holdings : holdings.slice(0, DEFAULT_VISIBLE)
  const allSelected = visibleHoldings.length > 0 && visibleHoldings.every((_, i) => selectedIndices.has(i))
  const someSelected = visibleHoldings.some((_, i) => selectedIndices.has(i)) && !allSelected

  return (
    <section className="holdings-section">
      <div className="holdings-header">
        <div className="section-label" style={{ marginBottom: 0 }}>
          Holdings — {holdings.length} assets
        </div>
        <button
          className="view-all-btn"
          onClick={() => setShowAll((v) => !v)}
        >
          {showAll ? 'View Less' : 'View All'}
        </button>
      </div>

      <div className="table-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th className="th--cb">
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={() => onToggleAll(visibleHoldings)}
                />
              </th>
              <th>Asset</th>
              <th>Holdings / Avg Buy</th>
              <th>Current Price</th>
              <th className="th--hide-sm">Short-Term Gain</th>
              <th className="th--hide-xs">Long-Term Gain</th>
              <th className="th--right">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {visibleHoldings.map((holding, i) => (
              <HoldingsRow
                key={`${holding.coin}-${holding.coinName}-${i}`}
                holding={holding}
                index={i}
                isSelected={selectedIndices.has(i)}
                onToggle={onToggleRow}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
