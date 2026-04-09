"use client";
import { mockTransactions, categoryColors } from "@/lib/mockData";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function ActivityPage() {
  return (
    <div className="fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text)", letterSpacing: "-0.02em" }}>Activity</h1>
        <p style={{ color: "var(--text-muted)", marginTop: 4, fontSize: "0.9rem" }}>Complete chronological log of your financial activity</p>
      </div>

      <div className="card">
        {mockTransactions.map((tx, idx) => {
          const color = categoryColors[tx.category] || "#64748B";
          const isIncome = tx.type === "income";
          const isSettle = tx.type === "settlement";
          const emoji = isIncome ? "💰" : isSettle ? "🤝" : "💳";

          return (
            <div key={tx.id}>
              <div className="feed-item">
                <div className="feed-icon" style={{ background: `${color}18`, borderRadius: 14 }}>
                  <span style={{ fontSize: "1.1rem" }}>{emoji}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--text)" }}>{tx.title}</span>
                    <span className="badge" style={{ background: `${color}18`, color, fontSize: "0.7rem" }}>{tx.category}</span>
                    {tx.group && <span className="badge badge-muted" style={{ fontSize: "0.7rem" }}>{tx.group}</span>}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 3 }}>
                    {tx.date}
                    {tx.paid_by ? ` · Paid by ${tx.paid_by}` : ""}
                    {tx.note ? ` · ${tx.note}` : ""}
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: "0.95rem", color: isIncome || isSettle ? "var(--success)" : "var(--danger)" }}>
                    {isIncome || isSettle ? "+" : "−"}{fmt(tx.amount)}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-light)", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    {tx.type}
                  </div>
                </div>
              </div>
              {idx < mockTransactions.length - 1 && null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
