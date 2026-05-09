import { useState, useMemo } from "react";
import Field from "../shared/Field";
import StatCard from "../shared/StatCard";
import PeriodToggle from "../shared/PeriodToggle";
import { calcPersonalTax } from "../../utils/taxCalc";
import { fmt, fmtPct } from "../../utils/formatters";
import { inputStyle, cardStyle, ghostBtn } from "../../styles/shared";

export default function PersonalTax({ onBack }) {
  const [period, setPeriod] = useState("monthly");
  const [income, setIncome] = useState(500000);

  const yearlyIncome = period === "monthly" ? income * 12 : income;
  const result = useMemo(() => calcPersonalTax(yearlyIncome), [yearlyIncome]);

  const bracketRows = [
    {
      range: "Up to RWF 60,000",
      rate: "0%",
      amount: Math.min(yearlyIncome, 60000) * 0,
    },
    {
      range: "RWF 60,001 – 1,200,000",
      rate: "20%",
      amount: Math.max(0, Math.min(yearlyIncome, 1200000) - 60000) * 0.2,
    },
    {
      range: "Above RWF 1,200,000",
      rate: "30%",
      amount: Math.max(0, yearlyIncome - 1200000) * 0.3,
    },
  ];

  return (
    <div style={{ maxWidth: 560, margin: "2rem auto", padding: "0 1.5rem" }}>
      <button onClick={onBack} style={ghostBtn}>
        ← Back
      </button>

      <h2
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: "#111",
          margin: "1.25rem 0 1.5rem",
        }}
      >
        Personal Tax Calculator
      </h2>

      <div style={{ ...cardStyle, marginBottom: 20 }}>
        <Field label="Income Period">
          <PeriodToggle value={period} onChange={setPeriod} />
        </Field>
        <Field
          label={`${period === "monthly" ? "Monthly" : "Yearly"} Income (RWF)`}
        >
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(+e.target.value)}
            style={inputStyle}
            min={0}
            step={10000}
          />
        </Field>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <StatCard
          label="Monthly Tax"
          value={`RWF ${fmt(result.taxMonthly)}`}
        />
        <StatCard
          label="Monthly Net Pay"
          value={`RWF ${fmt(result.netMonthly)}`}
          accent
        />
        <StatCard label="Yearly Tax" value={`RWF ${fmt(result.tax)}`} />
        <StatCard
          label="Effective Tax Rate"
          value={fmtPct(result.effectiveRate)}
        />
      </div>

      <div
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "12px 16px",
            borderBottom: "1px solid #e5e7eb",
            background: "#f9fafb",
          }}
        >
          <span style={{ fontWeight: 600, fontSize: 14, color: "#111" }}>
            Tax Brackets (Rwanda PAYE)
          </span>
        </div>
        <table
          style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}
        >
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {["Income Range (yearly)", "Rate", "Tax on Bracket"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "9px 14px",
                    textAlign: "left",
                    color: "#6b7280",
                    fontWeight: 500,
                    borderBottom: "1px solid #e5e7eb",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bracketRows.map((row, i) => (
              <tr
                key={i}
                style={{ background: i % 2 === 0 ? "#fff" : "#f9fafb" }}
              >
                <td style={{ padding: "9px 14px", color: "#374151" }}>
                  {row.range}
                </td>
                <td
                  style={{
                    padding: "9px 14px",
                    color: "#374151",
                    fontWeight: 500,
                  }}
                >
                  {row.rate}
                </td>
                <td
                  style={{
                    padding: "9px 14px",
                    color: row.amount > 0 ? "#dc2626" : "#9ca3af",
                  }}
                >
                  RWF {fmt(row.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
