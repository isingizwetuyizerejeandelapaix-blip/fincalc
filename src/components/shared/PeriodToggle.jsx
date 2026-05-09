export default function PeriodToggle({ value, onChange }) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {["monthly", "yearly"].map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          style={{
            flex: 1,
            padding: "8px 0",
            border: "1px solid " + (value === p ? "#111" : "#e5e7eb"),
            borderRadius: 8,
            background: value === p ? "#111" : "#fff",
            color: value === p ? "#fff" : "#374151",
            fontSize: 13,
            fontWeight: value === p ? 600 : 400,
            cursor: "pointer",
            textTransform: "capitalize",
          }}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
