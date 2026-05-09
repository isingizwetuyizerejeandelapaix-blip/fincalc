export default function Nav({ page, setPage }) {
  const links = [
    ["home", "Home"],
    ["loan", "Loan Calculator"],
    ["tax", "Tax Calculator"],
  ];

  return (
    <nav
      style={{
        borderBottom: "1px solid #e5e7eb",
        padding: "0 2rem",
        display: "flex",
        alignItems: "center",
        background: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          fontWeight: 700,
          fontSize: 18,
          color: "#111",
          marginRight: "2.5rem",
          padding: "1rem 0",
          letterSpacing: "-0.3px",
        }}
      >
        FinCalc
      </div>

      {links.map(([key, label]) => (
        <button
          key={key}
          onClick={() => setPage(key)}
          style={{
            background: "none",
            border: "none",
            borderBottom:
              page === key ? "2px solid #111" : "2px solid transparent",
            padding: "1rem 1.1rem",
            cursor: "pointer",
            fontSize: 14,
            fontWeight: page === key ? 600 : 400,
            color: page === key ? "#111" : "#6b7280",
            marginBottom: -1,
            transition: "all 0.15s",
          }}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
