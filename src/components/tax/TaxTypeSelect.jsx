function TaxCard({ icon, title, desc, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        padding: "1.5rem",
        cursor: "pointer",
        background: "#fff",
        transition: "box-shadow 0.15s, border-color 0.15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#d1d5db";
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#e5e7eb";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
      <div
        style={{ fontWeight: 600, fontSize: 16, color: "#111", marginBottom: 6 }}
      >
        {title}
      </div>
      <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6 }}>
        {desc}
      </div>
    </div>
  );
}

export default function TaxTypeSelect({ onSelect }) {
  return (
    <div style={{ maxWidth: 640, margin: "3rem auto", padding: "0 1.5rem" }}>
      <h2
        style={{
          fontSize: 24,
          fontWeight: 700,
          color: "#111",
          marginBottom: 4,
        }}
      >
        Tax Calculator
      </h2>
      <p style={{ color: "#6b7280", fontSize: 14, marginBottom: "1.5rem" }}>
        Select the type of tax calculation you need.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
        }}
      >
        <TaxCard
          icon="👤"
          title="Personal Tax"
          desc="Income tax for individuals — see your net pay and effective rate."
          onClick={() => onSelect("personal")}
        />
        <TaxCard
          icon="🏢"
          title="Business Tax"
          desc="Corporate tax, expenses, VAT, and net profit for businesses."
          onClick={() => onSelect("business")}
        />
      </div>
    </div>
  );
}
