"use client";
import { useState } from "react";
import { mockTransactions, Transaction } from "@/lib/mockData";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const SOURCES = ["Salary", "Freelance", "Gift", "Rental", "Investment", "Other"];

export default function IncomePage() {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", amount: "", source: "Salary", note: "" });
  const [incomes, setIncomes] = useState<Transaction[]>(
    mockTransactions.filter(t => t.type === "income")
  );

  const totalIncome = incomes.reduce((s, t) => s + t.amount, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newTx: Transaction = {
      id: `i${Date.now()}`,
      title: form.title,
      amount: parseFloat(form.amount),
      type: "income",
      category: "Income",
      date: new Date().toISOString().split("T")[0],
      note: form.note || undefined,
    };
    setIncomes(prev => [newTx, ...prev]);
    setShowModal(false);
    setForm({ title: "", amount: "", source: "Salary", note: "" });
  };

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text)", letterSpacing: "-0.02em" }}>Income</h1>
          <p style={{ color: "var(--text-muted)", marginTop: 4, fontSize: "0.9rem" }}>
            {incomes.length} income entries · Total <strong style={{ color: "var(--success)" }}>{fmt(totalIncome)}</strong> this month
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)} style={{ background: "var(--success)", border: "none" }}>
          ＋ Add Income
        </button>
      </div>

      {/* Summary Card */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 28 }}>
        <div className="card" style={{ background: "linear-gradient(135deg, #065F46, #059669)", color: "white", border: "none", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "-30%", right: "-5%", width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
          <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.8, marginBottom: 10 }}>Total Income</div>
          <div style={{ fontSize: "2.2rem", fontWeight: 900, letterSpacing: "-0.03em" }}>{fmt(totalIncome)}</div>
          <div style={{ fontSize: "0.82rem", opacity: 0.75, marginTop: 8 }}>April 2025</div>
        </div>
        <div className="card">
          <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginBottom: 10 }}>Sources</div>
          <div style={{ fontSize: "2rem", fontWeight: 900, color: "var(--text)" }}>{incomes.length}</div>
          <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: 8 }}>Salary · Freelance · etc.</div>
        </div>
        <div className="card">
          <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginBottom: 10 }}>Avg per Entry</div>
          <div style={{ fontSize: "2rem", fontWeight: 900, color: "var(--text)" }}>{fmt(Math.round(totalIncome / (incomes.length || 1)))}</div>
          <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: 8 }}>Average income source</div>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Source / Description</th>
              <th>Note</th>
              <th>Date</th>
              <th style={{ textAlign: "right" }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {incomes.map(tx => (
              <tr key={tx.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(16,185,129,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", flexShrink: 0 }}>💰</div>
                    <span style={{ fontWeight: 600 }}>{tx.title}</span>
                  </div>
                </td>
                <td style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>{tx.note || "—"}</td>
                <td style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>{tx.date}</td>
                <td style={{ textAlign: "right", fontWeight: 700, color: "var(--success)", fontSize: "1rem" }}>+{fmt(tx.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Income Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h2 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--text)" }}>Add Income</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "var(--text-muted)", lineHeight: 1 }}>×</button>
            </div>
            <form onSubmit={handleAdd} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Description *</label>
                <input className="input" placeholder="e.g. April Salary, Freelance project" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Amount (₹) *</label>
                  <input className="input" type="number" placeholder="0.00" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} required />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Source Type</label>
                  <select className="input" value={form.source} onChange={e => setForm(f => ({ ...f, source: e.target.value }))}>
                    {SOURCES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Note (optional)</label>
                <input className="input" placeholder="Any notes..." value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} />
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: "center", background: "var(--success)" }}>Add Income</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
