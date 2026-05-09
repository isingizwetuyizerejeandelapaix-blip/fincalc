import { useState, useMemo } from "react";
import Field from "../shared/Field";
import StatCard from "../shared/StatCard";
import PeriodToggle from "../shared/PeriodToggle";
import { calcBusinessTax } from "../../utils/taxCalc";
import { fmt, fmtPct } from "../../utils/formatters";
import { inputStyle, cardStyle, ghostBtn } from "../../styles/shared";

export default function BusinessTax({ onBack }) {
  const [period, setPeriod] = useState("monthly");
  const [revenue, setRevenue] = useState(5000000);
  const [expenses, setExpenses] = useState(2000000);
  const [vatEnabled, setVatEnabled] = useState(false);
  const [vatRate, setVatRate] = useState(18);

  const multiplier = period === "monthly" ? 12 : 1;

  const result = useMemo(
    () =>
      calcBusinessTax(
        revenue * multiplier,
        expenses * multiplier,
        vatEnabled,
        vatRate
      ),
    [revenue, expenses, multiplier, vatEnabled, vatRate]
  );

  const suffix = period === "monthly" ? "/month" : "/year";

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
        Business Tax Calculator
      </h2>

      <div style={{ ...cardStyle, marginBottom: 20 }}>
        <Field label="Period">
          <PeriodToggle value={period} onChange={setPeriod} />
        </Field>

        <Field label={`Revenue (RWF${suffix})`}>
          <input
            type="number"
            value={revenue}
            onChange={(e) => setRevenue(+e.target.value)}
            style={inputStyle}
            min={0}
            step={100000}
          />
        </Field>

        <Field label={`Business Expenses (RWF${suffix})`}>
          <input
            type="number"
            value={expenses}
            onChange={(e) => setExpenses(+e.target.value)}
            style={inputStyle}
            min={0}
            step={100000}
          />
        </Field>

        <Field label="VAT">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 14,
                color: "#374151",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={vatEnabled}
                onChange={(e) => setVatEnabled(e.target.checked)}
                style={{ width: 16, height: 16 }}
              />
              Include VAT
            </label>
            {vatEnabled && (
              <>
                <input
                  type="number"
                  value={vatRate}
                  onChange={(e) => setVatRate(+e.target.value)}
                  style={{ ...inputStyle, width: 80 }}
                  min={0}
                  max={100}
                />
                <span style={{ fontSize: 14, color: "#6b7280" }}>%</span>
              </>
            )}
          </div>
        </Field>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
        }}
      >
        <StatCard
          label="Yearly Revenue"
          value={`RWF ${fmt(revenue * multiplier)}`}
        />
        <StatCard
          label="Total Expenses"
          value={`RWF ${fmt(expenses * multiplier)}`}
        />
        <StatCard
          label="Profit Before Tax"
          value={`RWF ${fmt(result.profit)}`}
        />
        <StatCard
          label="Corporate Tax (30%)"
          value={`RWF ${fmt(result.tax)}`}
        />
        <StatCard
          label="Net Profit"
          value={`RWF ${fmt(result.net)}`}
          accent
        />
        <StatCard
          label="Effective Tax Rate"
          value={fmtPct(result.effectiveRate)}
        />
        {vatEnabled && (
          <StatCard
            label={`VAT (${vatRate}%)`}
            value={`RWF ${fmt(result.vat)}`}
          />
        )}
      </div>
    </div>
  );
}
