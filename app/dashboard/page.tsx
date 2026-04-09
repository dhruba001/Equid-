"use client";
import { mockBalances, mockGroups, mockFriends, mockTransactions, categoryColors } from "@/lib/mockData";

const fmt = (n: number) => `₹${Math.abs(n).toLocaleString("en-IN")}`;

export default function DashboardPage() {
  const totalIncome  = mockTransactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = mockTransactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  return (
    <div className="fade-in">
      {/* Page Title */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text)", letterSpacing: "-0.02em" }}>Dashboard</h1>
        <p style={{ color: "var(--text-muted)", marginTop: 4, fontSize: "0.9rem" }}>Your complete financial overview for April 2025</p>
      </div>

      {/* ─── Stat Cards ─── */}
      <div className="stat-grid">
        {/* Net Balance — Primary */}
        <div className="card card-primary" style={{ gridColumn: "1 / 2" }}>
          <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.75, marginBottom: 12 }}>Net Balance</div>
          <div style={{ fontSize: "2.4rem", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1 }}>{fmt(mockBalances.net)}</div>
          <div style={{ marginTop: 12, fontSize: "0.85rem", opacity: 0.8 }}>
            Income <span style={{ fontWeight: 700 }}>{fmt(totalIncome)}</span> &nbsp;·&nbsp; Spent <span style={{ fontWeight: 700 }}>{fmt(totalExpense)}</span>
          </div>
          {/* progress bar */}
          <div style={{ marginTop: 16, background: "rgba(255,255,255,0.15)", borderRadius: 99, height: 6 }}>
            <div style={{ width: `${Math.min((totalExpense / totalIncome) * 100, 100)}%`, background: "white", borderRadius: 99, height: 6, transition: "width 0.8s ease" }} />
          </div>
          <div style={{ fontSize: "0.75rem", opacity: 0.7, marginTop: 6 }}>{Math.round((totalExpense / totalIncome) * 100)}% of income spent</div>
        </div>

        {/* You are Owed */}
        <div className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>You Are Owed</span>
            <span style={{ fontSize: "1.2rem" }}>📥</span>
          </div>
          <div style={{ fontSize: "2rem", fontWeight: 900, color: "var(--success)", letterSpacing: "-0.02em" }}>{fmt(mockBalances.owed_to_you)}</div>
          <div style={{ marginTop: 8, fontSize: "0.82rem", color: "var(--text-muted)" }}>Across {mockFriends.filter(f => f.balance > 0).length} friends</div>
        </div>

        {/* You Owe */}
        <div className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>You Owe</span>
            <span style={{ fontSize: "1.2rem" }}>📤</span>
          </div>
          <div style={{ fontSize: "2rem", fontWeight: 900, color: "var(--danger)", letterSpacing: "-0.02em" }}>{fmt(mockBalances.you_owe)}</div>
          <div style={{ marginTop: 8, fontSize: "0.82rem", color: "var(--text-muted)" }}>To "Goa Weekend" group</div>
        </div>
      </div>

      {/* ─── Two-column: Groups + Activity ─── */}
      <div className="two-col">
        {/* Active Groups */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text)" }}>Active Groups</h2>
            <a href="/groups" style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>View all →</a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {mockGroups.map(g => (
              <div key={g.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: "var(--bg)", borderRadius: 12, cursor: "pointer", transition: "all 0.15s" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--text)" }}>{g.name}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 2 }}>{g.members} members</div>
                </div>
                <div>
                  {g.settled
                    ? <span className="badge badge-muted">Settled</span>
                    : g.balance < 0
                    ? <span className="badge badge-danger">−{fmt(g.balance)}</span>
                    : <span className="badge badge-success">+{fmt(g.balance)}</span>
                  }
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text)" }}>Recent Activity</h2>
            <a href="/activity" style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>View all →</a>
          </div>
          <div>
            {mockTransactions.slice(0, 5).map(tx => {
              const color = categoryColors[tx.category] || "#64748B";
              const isIncome = tx.type === "income";
              const isSettle = tx.type === "settlement";
              return (
                <div key={tx.id} className="feed-item">
                  <div className="feed-icon" style={{ background: `${color}18` }}>
                    <span style={{ fontSize: "1.1rem" }}>
                      {isIncome ? "💰" : isSettle ? "🤝" : "💳"}
                    </span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: "0.88rem", color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{tx.title}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2 }}>{tx.date} {tx.group ? `· ${tx.group}` : ""}</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem", color: isIncome || isSettle ? "var(--success)" : "var(--text-muted)", flexShrink: 0 }}>
                    {isIncome || isSettle ? "+" : "−"}{fmt(tx.amount)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── Friends Balance Row ─── */}
      <div className="card" style={{ marginTop: 24 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text)" }}>Friends Balance</h2>
          <a href="/friends" style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>Manage friends →</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
          {mockFriends.map(f => (
            <div key={f.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: "var(--bg)", borderRadius: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div className="avatar" style={{ width: 36, height: 36, fontSize: "0.8rem" }}>{f.avatar}</div>
                <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--text)" }}>{f.name.split(" ")[0]}</div>
              </div>
              {f.balance === 0
                ? <span className="badge badge-muted">Even</span>
                : f.balance > 0
                ? <span className="badge badge-success">+{fmt(f.balance)}</span>
                : <span className="badge badge-danger">−{fmt(f.balance)}</span>
              }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
