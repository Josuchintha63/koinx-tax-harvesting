import { useState } from 'react'
import './AssetCell.css'

export function AssetCell({ logo, coin, coinName }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="asset-cell">
      {imgError ? (
        <div className="coin-logo coin-logo--fallback">
          {coin.slice(0, 2)}
        </div>
      ) : (
        <div className="coin-logo">
          <img
            src={logo}
            alt={coin}
            onError={() => setImgError(true)}
          />
        </div>
      )}
      <div className="asset-info">
        <div className="asset-name">{coin}</div>
        <div className="asset-sub">{coinName}</div>
      </div>
    </div>
  )
}
