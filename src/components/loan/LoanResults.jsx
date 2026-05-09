import { useState } from "react";
import StatCard from "../shared/StatCard";
import { fmt } from "../../utils/formatters";
import { ghostBtn } from "../../styles/shared";

function AmortizationTable({ schedule }) {
  const [showFull, setShowFull] = useState(false);
  const rows = showFull ? schedule : schedule.slice(0, 12);

  return (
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
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 14, color: "#111" }}>
          Amortization Schedule
        </span>
        <span style={{ fontSize: 13, color: "#6b7280" }}>
          {schedule.length} months total
        </span>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}
        >
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {["Month", "Payment", "Principal", "Interest", "Balance"].map(
                (h) => (
                  <th
                    key={h}
                    style={{
                      padding: "10px 14px",
                      textAlign: h === "Month" ? "center" : "right",
                      color: "#6b7280",
                      fontWeight: 500,
                      borderBottom: "1px solid #e5e7eb",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.month}
                style={{ background: i % 2 === 0 ? "#fff" : "#f9fafb" }}
              >
                <td
                  style={{
                    padding: "9px 14px",
                    textAlign: "center",
                    color: "#6b7280",
                  }}
                >
                  {row.month}
                </td>
                <td
                  style={{
                    padding: "9px 14px",
                    textAlign: "right",
                    color: "#111",
                  }}
                >
                  RWF {fmt(row.payment)}
                </td>
                <td
                  style={{
                    padding: "9px 14px",
                    textAlign: "right",
                    color: "#059669",
                  }}
                >
                  RWF {fmt(row.principal)}
                </td>
                <td
                  style={{
                    padding: "9px 14px",
                    textAlign: "right",
                    color: "#dc2626",
                  }}
                >
                  RWF {fmt(row.interest)}
                </td>
                <td
                  style={{
                    padding: "9px 14px",
                    textAlign: "right",
                    color: "#374151",
                  }}
                >
                  RWF {fmt(row.balance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {schedule.length > 12 && (
        <div
          style={{
            padding: "10px 16px",
            borderTop: "1px solid #e5e7eb",
            textAlign: "center",
          }}
        >
          <button
            onClick={() => setShowFull(!showFull)}
            style={{
              background: "none",
              border: "none",
              color: "#2563eb",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            {showFull
              ? "Show less"
              : `Show all ${schedule.length} months`}
          </button>
        </div>
      )}
    </div>
  );
}

export default function LoanResults({
  bank,
  amount,
  rate,
  months,
  results,
  onBack,
  onReset,
}) {
  const { monthly, totalPaid, totalInterest, schedule } = results;

  return (
    <div style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1.5rem" }}>
      <button onClick={onBack} style={ghostBtn}>
        ← Edit loan
      </button>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          margin: "1.25rem 0 1.5rem",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#111",
              margin: 0,
            }}
          >
            Loan Summary
          </h2>
          <p style={{ color: "#6b7280", fontSize: 14, margin: "4px 0 0" }}>
            {bank.name} · {rate}% p.a. · {months} months
          </p>
        </div>
        <button
          onClick={onReset}
          style={{
            background: "none",
            border: "1px solid #e5e7eb",
            color: "#374151",
            borderRadius: 8,
            padding: "8px 14px",
            fontSize: 13,
            cursor: "pointer",
          }}
        >
          New Calculation
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
          marginBottom: "1.5rem",
        }}
      >
        <StatCard
          label="Monthly Payment"
          value={`RWF ${fmt(monthly)}`}
          accent
        />
        <StatCard
          label="Total Interest"
          value={`RWF ${fmt(totalInterest)}`}
        />
        <StatCard label="Total Paid" value={`RWF ${fmt(totalPaid)}`} />
      </div>

      <AmortizationTable schedule={schedule} />
    </div>
  );
}
