# FinCalc — Loan & Tax Calculator

A React frontend for bank loan calculations and tax estimation, built for Rwanda.

## Features

- **Loan Calculator** — select a bank, auto-fill interest rates, calculate monthly payments, total interest, and view a full amortization schedule
- **Personal Tax Calculator** — Rwanda PAYE brackets, monthly/yearly toggle, net pay and effective rate
- **Business Tax Calculator** — revenue, expenses, corporate tax (30%), optional VAT

## Project Structure

```
fincalc/
├── public/
│   └── index.html
└── src/
    ├── App.jsx                   # Root app + page routing
    ├── index.js
    ├── index.css
    ├── data/
    │   ├── banks.js              # Bank list with rates and terms
    │   └── taxBrackets.js        # Rwanda tax brackets
    ├── utils/
    │   ├── formatters.js         # fmt(), fmtPct()
    │   ├── loanCalc.js           # Amortization calculation
    │   └── taxCalc.js            # Personal + business tax logic
    ├── styles/
    │   └── shared.js             # Shared inline style objects
    └── components/
        ├── Home.jsx              # Landing page
        ├── shared/
        │   ├── Nav.jsx
        │   ├── StatCard.jsx
        │   ├── Field.jsx
        │   └── PeriodToggle.jsx
        ├── loan/
        │   ├── LoanSection.jsx   # Loan step router
        │   ├── BankList.jsx      # Bank selection grid
        │   ├── LoanCalc.jsx      # Loan input form
        │   └── LoanResults.jsx   # Results + amortization table
        └── tax/
            ├── TaxSection.jsx    # Tax mode router
            ├── TaxTypeSelect.jsx # Personal vs Business selection
            ├── PersonalTax.jsx   # Personal tax calculator
            └── BusinessTax.jsx   # Business tax calculator
```

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

- Add or edit banks in `src/data/banks.js`
- Update tax brackets in `src/data/taxBrackets.js`
- Shared styles live in `src/styles/shared.js`
