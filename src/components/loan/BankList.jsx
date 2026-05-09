import BANKS from "../../data/banks";

function BankCard({ bank, onSelect }) {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        padding: "1.25rem",
        background: "#fff",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 12,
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
            flexShrink: 0,
          }}
        >
          {bank.shortName}
        </div>
        <div style={{ fontWeight: 600, fontSize: 15, color: "#111" }}>
          {bank.name}
        </div>
      </div>

      <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 4 }}>
        Interest rate
      </div>
      <div
        style={{
          fontWeight: 600,
          color: "#111",
          fontSize: 15,
          marginBottom: 8,
        }}
      >
        {bank.rateMin}% – {bank.rateMax}% p.a.
      </div>

      <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 6 }}>
        Loan types
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
          marginBottom: 16,
        }}
      >
        {bank.types.map((t) => (
          <span
            key={t}
            style={{
              background: "#f3f4f6",
              borderRadius: 4,
              padding: "2px 8px",
              fontSize: 12,
              color: "#374151",
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <button
        onClick={() => onSelect(bank)}
        style={{
          width: "100%",
          background: "#111",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          padding: "9px 0",
          fontSize: 13,
          fontWeight: 500,
          cursor: "pointer",
        }}
      >
        Select Bank →
      </button>
    </div>
  );
}

export default function BankList({ onSelect }) {
  return (
    <div style={{ maxWidth: 860, margin: "2rem auto", padding: "0 1.5rem" }}>
      <h2
        style={{
          fontSize: 24,
          fontWeight: 700,
          color: "#111",
          marginBottom: 4,
        }}
      >
        Select a Bank
      </h2>
      <p
        style={{
          color: "#6b7280",
          fontSize: 14,
          marginBottom: "1.5rem",
        }}
      >
        Choose a bank to auto-fill interest rates and loan options.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
        }}
      >
        {BANKS.map((bank) => (
          <BankCard key={bank.id} bank={bank} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}
