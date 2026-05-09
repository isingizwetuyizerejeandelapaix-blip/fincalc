import Field from "../shared/Field";
import { inputStyle, cardStyle, primaryBtn, ghostBtn } from "../../styles/shared";

export default function LoanCalc({
  bank,
  loanType,
  setLoanType,
  amount,
  setAmount,
  rate,
  setRate,
  months,
  setMonths,
  onBack,
  onCalculate,
}) {
  return (
    <div style={{ maxWidth: 580, margin: "2rem auto", padding: "0 1.5rem" }}>
      <button onClick={onBack} style={ghostBtn}>
        ← Back to banks
      </button>

      {/* Bank header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          margin: "1.25rem 0 1.5rem",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 8,
            background: bank.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 700,
            fontSize: 13,
          }}
        >
          {bank.shortName}
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 16, color: "#111" }}>
            {bank.name}
          </div>
          <div style={{ fontSize: 13, color: "#6b7280" }}>
            {bank.rateMin}% – {bank.rateMax}% p.a.
          </div>
        </div>
      </div>

      <div style={cardStyle}>
        <Field label="Loan Type">
          <select
            value={loanType}
            onChange={(e) => setLoanType(e.target.value)}
            style={inputStyle}
          >
            {bank.types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>

        <Field label="Loan Amount (RWF)">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(+e.target.value)}
            style={inputStyle}
            min={50000}
            step={50000}
          />
        </Field>

        <Field label={`Annual Interest Rate: ${rate}%`}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <input
              type="range"
              min={bank.rateMin}
              max={bank.rateMax}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(+e.target.value)}
              style={{ flex: 1 }}
            />
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(+e.target.value)}
              style={{ ...inputStyle, width: 70 }}
              step={0.1}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12,
              color: "#9ca3af",
              marginTop: 4,
            }}
          >
            <span>{bank.rateMin}% (min)</span>
            <span>{bank.rateMax}% (max)</span>
          </div>
        </Field>

        <Field label="Loan Duration">
          <select
            value={months}
            onChange={(e) => setMonths(+e.target.value)}
            style={inputStyle}
          >
            {bank.terms.map((t) => (
              <option key={t} value={t}>
                {t} months ({(t / 12).toFixed(1)} yrs)
              </option>
            ))}
          </select>
        </Field>

        <button onClick={onCalculate} style={{ ...primaryBtn, marginTop: 8 }}>
          Calculate Loan
        </button>
      </div>
    </div>
  );
}
