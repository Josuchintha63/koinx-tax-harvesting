import './Checkbox.css'

export function Checkbox({ checked, indeterminate, onChange }) {
  return (
    <div className="cb-wrap" onClick={(e) => { e.stopPropagation(); onChange() }}>
      <div className={`cb ${checked ? 'cb--checked' : ''} ${indeterminate ? 'cb--indeterminate' : ''}`}>
        {checked && <span className="cb__icon">✓</span>}
        {!checked && indeterminate && <span className="cb__icon cb__icon--dash">—</span>}
      </div>
    </div>
  )
}
