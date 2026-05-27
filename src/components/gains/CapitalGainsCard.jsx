import { formatINR } from '../../utils/formatters'
import './CapitalGainsCard.css'

function GainRow({ label, value, isBlue }) {
  const cls = isBlue
    ? 'gain-val'
    : value < 0
    ? 'gain-val gain-val--neg'
    : 'gain-val gain-val--pos'

  return (
    <div className="gain-row">
      <span className="gain-label">{label}</span>
      <span className={cls}>
        {value < 0 ? '-' : ''}₹{formatINR(Math.abs(value))}
      </span>
    </div>
  )
}

function GainsColumn({ type, profits, losses, isBlue }) {
  const net = profits - losses
  return (
    <div className="gains-col">
      <div className="gains-type">{type}</div>
      <GainRow label="Profits" value={profits} isBlue={isBlue} />
      <GainRow label="Losses" value={-losses} isBlue={isBlue} />
      <div className="gains-divider" />
      <div className="net-row">
        <span className="net-label">Net</span>
        <span className={`net-val ${isBlue ? '' : net >= 0 ? 'net-val--pos' : 'net-val--neg'}`}>
          {net < 0 ? '-' : ''}₹{formatINR(Math.abs(net))}
        </span>
      </div>
    </div>
  )
}

export function CapitalGainsCard({ title, badge, data, isBlue, savings }) {
  if (!data) return null

  const stcgNet = data.stcg.profits - data.stcg.losses
  const ltcgNet = data.ltcg.profits - data.ltcg.losses
  const realised = stcgNet + ltcgNet

  return (
    <div className={`card ${isBlue ? 'card--blue' : 'card--dark'}`}>
      <div className="card__header">
        <h2 className="card__title">{title}</h2>
        <span className="card__badge">{badge}</span>
      </div>

      <div className="gains-grid">
        <GainsColumn
          type="Short-term"
          profits={data.stcg.profits}
          losses={data.stcg.losses}
          isBlue={isBlue}
        />
        <GainsColumn
          type="Long-term"
          profits={data.ltcg.profits}
          losses={data.ltcg.losses}
          isBlue={isBlue}
        />
      </div>

      <div className="realised-section">
        <span className="realised-label">Realised Capital Gains</span>
        <span className={`realised-val ${isBlue ? '' : realised >= 0 ? 'realised-val--pos' : 'realised-val--neg'}`}>
          {realised < 0 ? '-' : ''}₹{formatINR(Math.abs(realised))}
        </span>
      </div>

      {isBlue && savings !== null && savings > 0 && (
        <div className="savings-banner">
          <span>🎉</span>
          <span>You're going to save ₹{formatINR(savings)}!</span>
        </div>
      )}
    </div>
  )
}
