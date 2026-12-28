# Finance Calculators | VariantDesigner

A responsive, privacy-first calculator toolkit by [VariantDesigner](https://variantdesigner.com). Six educational calculators for Indian rupee-based personal finance planning. No account, API, or data collection.

## Run the app

**Offline:** download the repository ZIP, extract it and open `finance-calculators/index.html` in a modern browser. Keep the folder and parent `assets/` directory together for the original VariantDesigner logo.

Alternatively, download `standalone.html` from this project folder and open it directly in your browser. It includes the scripts, styles and logo in one file; no installation is required.

**Local server:** from the repository root, run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/finance-calculators/`.

No build step or runtime dependencies are needed. This is the initial source release; a hosted GitHub Pages demo is not configured.

## Calculators

| Tool | Inputs | Result |
| --- | --- | --- |
| SIP | Monthly contribution, nominal annual rate, months | Future value, contributed amount, estimated growth |
| Lump sum | Initial amount, nominal annual rate, months | Future value and estimated growth |
| Loan EMI | Loan amount, annual interest rate, months | Fixed monthly instalment, total interest and repayment |
| Savings goal | Target, existing savings, nominal annual rate, months | Estimated required monthly contribution |
| Inflation | Present cost, annual inflation, years | Future equivalent cost and purchasing power |
| Emergency reserve | Monthly essential expenses, chosen coverage months, existing reserve | Reserve target and remaining gap |

Amounts are in INR. Inputs are illustrative, not recommendations. All calculations run locally; copy and print controls let users retain a summary.

## Methodology

Let `r = annual percentage / 1200` be the monthly nominal rate, `n` be months, and `F = ((1+r)^n-1)/r`. When `r = 0`, use `F = n`.

- **SIP:** `FV = monthly payment × F` (end-of-month contributions).
- **Lump sum:** `FV = principal × (1+r)^n`.
- **EMI:** `payment = principal × r / (1-(1+r)^(-n))`; zero-rate payment = principal/n.
- **Savings goal:** `payment = max(0, (target - existing savings × (1+r)^n)/F)`.
- **Inflation:** future cost = current cost × `(1+inflation/100)^years`; purchasing power = current amount divided by that factor.
- **Emergency reserve:** target = monthly expenses × chosen coverage; gap = max(0, target − existing reserve).

Calculations retain full floating-point precision internally and format currency to up to two decimal places. The investment calculators assume constant, non-negative returns and do not model market volatility or negative-return scenarios. Actual investment outcomes, inflation, fees, taxes and lender rounding may differ.

## Testing

Run the formula tests using Node.js:

```sh
node finance-calculators/test.js
node finance-calculators/ui-smoke.test.js
```

The calculation engine has 21 numerical and validation assertions, including the zero-rate case and goal coverage. The UI smoke test uses a simulated DOM to check tab navigation, input updates, reset and error feedback without a browser dependency. Visual testing in a real browser is recommended before hosting publicly.

## Project files

- `index.html` — page structure
- `styles.css` — responsive design and print layout
- `calculations.js` — pure calculation engine
- `app.js` — calculator interface, validation and summaries
- `test.js` / `ui-smoke.test.js` — automated checks
- `standalone.html` — generated offline single-file build

**Disclaimer:** Financial resources are for educational and organizational purposes, not individualized investment or borrowing advice. Results are illustrative, not guaranteed. No license to reuse VariantDesigner's brand artwork is implied.
