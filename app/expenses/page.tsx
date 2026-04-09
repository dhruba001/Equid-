"use client";
import { useState } from "react";
import { mockTransactions, categoryColors, Transaction } from "@/lib/mockData";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const CATEGORIES = ["All", "Food", "Travel", "Entertainment", "Groceries", "Utilities"];

export default function ExpensesPage() {
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", amount: "", category: "Food", group: "", note: "", paid_by: "You" });
  const [transactions, setTransactions] = useState<Transaction[]>(
    mockTransactions.filter(t => t.type === "expense")
  );

  const filtered = filter === "All" ? transactions : transactions.filter(t => t.category === filter);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newTx: Transaction = {
      id: `t${Date.now()}`,
      title: form.title,
      amount: parseFloat(form.amount),
      type: "expense",
      category: form.category,
      date: new Date().toISOString().split("T")[0],
      paid_by: form.paid_by,
      group: form.group || undefined,
      note: form.note || undefined,
    };
    setTransactions(prev => [newTx, ...prev]);
    setShowModal(false);
    setForm({ title: "", amount: "", category: "Food", group: "", note: "", paid_by: "You" });
  };

  const totalSpent = filtered.reduce((s, t) => s + t.amount, 0);

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text)", letterSpacing: "-0.02em" }}>Expenses</h1>
          <p style={{ color: "var(--text-muted)", marginTop: 4, fontSize: "0.9rem" }}>
            {filtered.length} transactions · Total spent <strong style={{ color: "var(--danger)" }}>{fmt(totalSpent)}</strong>
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          ＋ Add Expense
        </button>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: "7px 16px", borderRadius: 99, border: "none", cursor: "pointer", fontSize: "0.82rem", fontWeight: 600, transition: "all 0.15s",
              background: filter === cat ? "var(--primary)" : "var(--bg-card)",
              color: filter === cat ? "white" : "var(--text-muted)",
              border: filter === cat ? "none" : "1px solid var(--border)",
            }}
          >{cat}</button>
        ))}
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Category</th>
              <th>Group</th>
              <th>Paid by</th>
              <th>Date</th>
              <th style={{ textAlign: "right" }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(tx => {
              const color = categoryColors[tx.category] || "#64748B";
              return (
                <tr key={tx.id} style={{ cursor: "pointer" }}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
                      <span style={{ fontWeight: 600 }}>{tx.title}</span>
                    </div>
                    {tx.note && <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginLeft: 18, marginTop: 2 }}>{tx.note}</div>}
                  </td>
                  <td>
                    <span className="badge" style={{ background: `${color}18`, color }}>{tx.category}</span>
                  </td>
                  <td style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>{tx.group || "—"}</td>
                  <td style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>{tx.paid_by || "—"}</td>
                  <td style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>{tx.date}</td>
                  <td style={{ textAlign: "right", fontWeight: 700, color: "var(--danger)" }}>−{fmt(tx.amount)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>
            <div style={{ fontSize: "2rem", marginBottom: 12 }}>🎉</div>
            No expenses found
          </div>
        )}
      </div>

      {/* Add Expense Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h2 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--text)" }}>Add Expense</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "var(--text-muted)", lineHeight: 1 }}>×</button>
            </div>
            <form onSubmit={handleAdd} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Description *</label>
                <input className="input" placeholder="e.g. Dinner at Barbeque Nation" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Amount (₹) *</label>
                  <input className="input" type="number" placeholder="0.00" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} required />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Category</label>
                  <select className="input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                    {["Food","Travel","Entertainment","Groceries","Utilities","Other"].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Paid by</label>
                  <select className="input" value={form.paid_by} onChange={e => setForm(f => ({ ...f, paid_by: e.target.value }))}>
                    {["You","Raj Kumar","Pooja Sharma","Arjun Singh","Naina Gupta"].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Group (optional)</label>
                  <input className="input" placeholder="e.g. Goa Weekend" value={form.group} onChange={e => setForm(f => ({ ...f, group: e.target.value }))} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Note (optional)</label>
                <input className="input" placeholder="Any additional notes..." value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} />
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>Add Expense</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
