function ToolCard({ onClick, icon, title, desc, cta }) {
  return (
    <div
      onClick={onClick}
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: "1.5rem",
        cursor: "pointer",
        background: "#fff",
        transition: "box-shadow 0.15s, border-color 0.15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
        e.currentTarget.style.borderColor = "#d1d5db";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "#e5e7eb";
      }}
    >
      <div style={{ fontSize: 32, marginBottom: 12 }}>{icon}</div>
      <div
        style={{ fontWeight: 600, fontSize: 17, color: "#111", marginBottom: 6 }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 14,
          color: "#6b7280",
          lineHeight: 1.6,
          marginBottom: 20,
        }}
      >
        {desc}
      </div>
      <div
        style={{
          display: "inline-block",
          background: "#111",
          color: "#fff",
          borderRadius: 8,
          padding: "8px 16px",
          fontSize: 13,
          fontWeight: 500,
        }}
      >
        {cta}
      </div>
    </div>
  );
}

export default function Home({ setPage }) {
  return (
    <div style={{ maxWidth: 700, margin: "4rem auto", padding: "0 1.5rem" }}>
      <h1
        style={{
          fontSize: 32,
          fontWeight: 700,
          color: "#111",
          marginBottom: 8,
          letterSpacing: "-0.5px",
        }}
      >
        Financial Tools
      </h1>
      <p
        style={{ color: "#6b7280", fontSize: 16, marginBottom: "2.5rem" }}
      >
        Simple calculators for loans and taxes — built for Rwanda.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        <ToolCard
          onClick={() => setPage("loan")}
          icon="🏦"
          title="Loan Calculator"
          desc="Choose a bank and calculate your loan with full amortization schedule."
          cta="Start Loan Calculation"
        />
        <ToolCard
          onClick={() => setPage("tax")}
          icon="🧾"
          title="Tax Calculator"
          desc="Calculate personal income tax or business tax and net profit."
          cta="Start Tax Calculation"
        />
      </div>
    </div>
  );
}
