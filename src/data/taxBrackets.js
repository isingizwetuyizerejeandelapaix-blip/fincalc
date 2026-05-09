// Rwanda PAYE personal income tax brackets (annual)
export const PERSONAL_BRACKETS = [
  { min: 0,       max: 60000,    rate: 0.00 },
  { min: 60000,   max: 1200000,  rate: 0.20 },
  { min: 1200000, max: Infinity, rate: 0.30 },
];

// Rwanda corporate income tax rate
export const CORPORATE_TAX_RATE = 0.30;
