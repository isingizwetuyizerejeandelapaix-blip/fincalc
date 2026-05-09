export default function StatCard({ label, value, accent = false }) {
  return (
    <div
      style={{
        background: accent ? "#111" : "#f9fafb",
        borderRadius: 8,
        padding: "14px 16px",
        border: "1px solid " + (accent ? "#111" : "#e5e7eb"),
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: accent ? "#9ca3af" : "#6b7280",
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 16,
          fontWeight: 700,
          color: accent ? "#fff" : "#111",
        }}
      >
        {value}
      </div>
    </div>
  );
}
