# KoinX – Tax Loss Harvesting

A responsive React application that simulates tax-loss harvesting for crypto portfolios.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build & Deploy

```bash
npm run build       # outputs to /dist
npm run preview     # preview the build locally
```

Deploy the `/dist` folder to Vercel or Netlify.

## Project Structure

```
src/
├── api/
│   ├── capitalGains.js       # Mock capital gains API (promise-based)
│   └── holdings.js           # Mock holdings API (promise-based)
│
├── hooks/
│   ├── useTaxData.js         # Fetches both APIs, handles loading/error
│   └── useHarvestSelection.js # Manages selection state + computes after-gains
│
├── utils/
│   └── formatters.js         # Number formatters + business logic (computeAfterGains)
│
├── components/
│   ├── ui/
│   │   ├── Header.jsx/css    # Sticky top navbar
│   │   ├── Checkbox.jsx/css  # Reusable checkbox with indeterminate state
│   │   └── Loader.jsx/css    # Animated loading dots
│   │
│   ├── gains/
│   │   └── CapitalGainsCard.jsx/css  # Pre/After harvesting cards
│   │
│   └── holdings/
│       ├── HoldingsTable.jsx/css     # Table wrapper with View All toggle
│       ├── HoldingsRow.jsx/css       # Individual table row
│       └── AssetCell.jsx/css         # Coin logo + name cell
│
├── styles/
│   └── global.css            # CSS variables + base reset
│
├── App.jsx                   # Root component
├── App.css                   # Layout (cards grid, etc.)
└── main.jsx                  # React entry point
```

## Features

- Pre & After Harvesting capital gains cards
- Real-time updates on holding selection
- Select all / deselect all with indeterminate state
- Savings banner when tax reduction is detected
- View All / View Less toggle (8 rows default)
- Coin logo with fallback to initials
- Responsive: stacks to single column on mobile
- Error state for failed API calls

## Assumptions

- Holdings are sorted by absolute STCG gain (largest first)
- "Amount to Sell" shows `totalHolding` when a row is selected
- Savings banner shows only when post-harvesting realised gains < pre-harvesting
- Mock APIs simulate network latency (600–800ms delay)
