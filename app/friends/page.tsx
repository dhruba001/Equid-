"use client";
import { useState } from "react";
import { mockFriends } from "@/lib/mockData";

const fmt = (n: number) => `₹${Math.abs(n).toLocaleString("en-IN")}`;

export default function FriendsPage() {
  const [friends, setFriends] = useState(mockFriends);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setFriends(prev => [...prev, { id: `f${Date.now()}`, name: form.name, avatar: form.name[0].toUpperCase(), balance: 0, phone: form.phone }]);
    setShowModal(false);
    setForm({ name: "", phone: "" });
  };

  const owed = friends.filter(f => f.balance > 0).reduce((s, f) => s + f.balance, 0);
  const owing = friends.filter(f => f.balance < 0).reduce((s, f) => s + Math.abs(f.balance), 0);

  return (
    <div className="fade-in">
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text)", letterSpacing: "-0.02em" }}>Friends</h1>
          <p style={{ color: "var(--text-muted)", marginTop: 4, fontSize: "0.9rem" }}>{friends.length} friends · owed <strong style={{ color: "var(--success)" }}>{fmt(owed)}</strong> · owing <strong style={{ color: "var(--danger)" }}>{fmt(owing)}</strong></p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>＋ Add Friend</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Friend</th>
              <th>Phone</th>
              <th>Balance</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {friends.map(f => (
              <tr key={f.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div className="avatar">{f.avatar}</div>
                    <span style={{ fontWeight: 600 }}>{f.name}</span>
                  </div>
                </td>
                <td style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>{f.phone}</td>
                <td style={{ fontWeight: 700, color: f.balance > 0 ? "var(--success)" : f.balance < 0 ? "var(--danger)" : "var(--text-muted)" }}>
                  {f.balance > 0 ? `+${fmt(f.balance)}` : f.balance < 0 ? `−${fmt(f.balance)}` : "—"}
                </td>
                <td>
                  {f.balance === 0
                    ? <span className="badge badge-muted">Even</span>
                    : f.balance > 0
                    ? <span className="badge badge-success">Owes you</span>
                    : <span className="badge badge-danger">You owe</span>
                  }
                </td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn btn-ghost" style={{ padding: "6px 12px", fontSize: "0.78rem" }}>Remind</button>
                    <button className="btn" style={{ padding: "6px 12px", fontSize: "0.78rem", background: "rgba(16,185,129,0.1)", color: "var(--success)", border: "none" }}>Settle</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h2 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--text)" }}>Add Friend</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "var(--text-muted)", lineHeight: 1 }}>×</button>
            </div>
            <form onSubmit={handleAdd} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Full Name *</label>
                <input className="input" placeholder="e.g. Raj Kumar" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
              </div>
              <div>
                <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Phone Number *</label>
                <input className="input" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} required />
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>Send Invite</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
