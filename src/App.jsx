import { Header } from './components/ui/Header'
import { Loader } from './components/ui/Loader'
import { CapitalGainsCard } from './components/gains/CapitalGainsCard'
import { HoldingsTable } from './components/holdings/HoldingsTable'
import { useTaxData } from './hooks/useTaxData'
import { useHarvestSelection } from './hooks/useHarvestSelection'
import './styles/global.css'
import './App.css'

function InfoBox() {
  return (
    <div className="info-box">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="7.5" stroke="#3d82ff" />
        <path d="M8 7v4M8 5.5v.5" stroke="#3d82ff" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span>
        <strong>How it works:</strong> Select holdings in the table to simulate
        tax-loss harvesting. The "After Harvesting" card updates in real-time to
        show your potential savings.
      </span>
    </div>
  )
}

export default function App() {
  const { capitalGains, holdings, loading, error } = useTaxData()

  const {
    selectedIndices,
    toggleRow,
    toggleAll,
    afterGains,
    savings,
  } = useHarvestSelection(capitalGains, holdings)

  return (
    <div className="app">
      <Header />

      <main className="main">
        {loading && <Loader />}

        {error && (
          <div className="error-state">
            ⚠️ Failed to load data: {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <InfoBox />

            <p className="section-label">Capital Gains Overview</p>
            <div className="cards-row">
              <CapitalGainsCard
                title="Pre Harvesting"
                badge="Current"
                data={capitalGains}
                isBlue={false}
              />
              <CapitalGainsCard
                title="After Harvesting"
                badge="Simulated"
                data={afterGains}
                isBlue={true}
                savings={savings}
              />
            </div>

            <HoldingsTable
              holdings={holdings}
              selectedIndices={selectedIndices}
              onToggleRow={toggleRow}
              onToggleAll={toggleAll}
            />
          </>
        )}
      </main>
    </div>
  )
}
