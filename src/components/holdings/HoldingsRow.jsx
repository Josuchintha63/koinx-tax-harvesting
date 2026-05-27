import { Checkbox } from '../ui/Checkbox'
import { AssetCell } from './AssetCell'
import { formatINR, formatPrice, formatHolding, formatGain } from '../../utils/formatters'
import './HoldingsRow.css'

export function HoldingsRow({ holding, index, isSelected, onToggle }) {
  const { coin, coinName, logo, currentPrice, totalHolding, averageBuyPrice, stcg, ltcg } = holding

  const avgBuyFmt = averageBuyPrice < 1
    ? averageBuyPrice.toFixed(6)
    : formatINR(averageBuyPrice)

  return (
    <tr
      className={`holdings-row ${isSelected ? 'holdings-row--selected' : ''}`}
      onClick={() => onToggle(index)}
    >
      <td className="td--cb">
        <Checkbox
          checked={isSelected}
          indeterminate={false}
          onChange={() => onToggle(index)}
        />
      </td>

      <td>
        <AssetCell logo={logo} coin={coin} coinName={coinName} />
      </td>

      <td>
        <div className="mono">{formatHolding(totalHolding)}</div>
        <div className="sub-text">avg ₹{avgBuyFmt}</div>
      </td>

      <td>
        <div className="mono">{formatPrice(currentPrice)}</div>
      </td>

      <td>
        <div className={`mono ${stcg.gain > 0 ? 'text--pos' : stcg.gain < 0 ? 'text--neg' : ''}`}>
          {formatGain(stcg.gain)}
        </div>
        <div className="sub-text">{formatHolding(stcg.balance)} units</div>
      </td>

      <td>
        <div className={`mono ${ltcg.gain > 0 ? 'text--pos' : ltcg.gain < 0 ? 'text--neg' : ''}`}>
          {formatGain(ltcg.gain)}
        </div>
        <div className="sub-text">{formatHolding(ltcg.balance)} units</div>
      </td>

      <td className="td--amount">
        {isSelected ? (
          <span className="amount-badge">{formatHolding(totalHolding)}</span>
        ) : (
          <span className="amount-empty">—</span>
        )}
      </td>
    </tr>
  )
}
