"use client";
import { useState } from "react";
import { mockGroups } from "@/lib/mockData";

const fmt = (n: number) => `₹${Math.abs(n).toLocaleString("en-IN")}`;

export default function GroupsPage() {
  const [showModal, setShowModal] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: "", members: "" });
  const [groups, setGroups] = useState(mockGroups);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setGroups(prev => [...prev, { id: `g${Date.now()}`, name: newGroup.name, members: parseInt(newGroup.members) || 2, balance: 0, currency: "₹", settled: true }]);
    setShowModal(false);
    setNewGroup({ name: "", members: "" });
  };

  return (
    <div className="fade-in">
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text)", letterSpacing: "-0.02em" }}>Groups</h1>
          <p style={{ color: "var(--text-muted)", marginTop: 4, fontSize: "0.9rem" }}>{groups.length} active groups</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>＋ New Group</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
        {groups.map(g => (
          <div key={g.id} className="card" style={{ cursor: "pointer", transition: "transform 0.15s, box-shadow 0.15s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 30px rgba(0,0,0,0.1)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}
          >
            <div style={{ fontSize: "2rem", marginBottom: 12 }}>{g.name.split(" ").pop()}</div>
            <div style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--text)", marginBottom: 4 }}>
              {g.name.replace(/[\u{1F300}-\u{1FFFF}]/gu, "").replace(/[\u{2600}-\u{27FF}]/gu, "").trim()}
            </div>
            <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: 16 }}>{g.members} members</div>
            <div className="divider" style={{ margin: "0 0 16px" }} />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>Your share</span>
              {g.settled
                ? <span className="badge badge-muted">All settled ✓</span>
                : g.balance < 0
                ? <span className="badge badge-danger">You owe {fmt(g.balance)}</span>
                : <span className="badge badge-success">You're owed {fmt(g.balance)}</span>
              }
            </div>
            <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
              <button className="btn btn-ghost" style={{ flex: 1, justifyContent: "center", padding: "8px 12px", fontSize: "0.8rem" }}>View</button>
              <button className="btn" style={{ flex: 1, justifyContent: "center", padding: "8px 12px", fontSize: "0.8rem", background: "rgba(16,185,129,0.1)", color: "var(--success)", border: "none" }}>Settle Up</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h2 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--text)" }}>New Group</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "var(--text-muted)", lineHeight: 1 }}>×</button>
            </div>
            <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Group Name *</label>
                <input className="input" placeholder="e.g. Goa Trip 2025 🏖️" value={newGroup.name} onChange={e => setNewGroup(g => ({ ...g, name: e.target.value }))} required />
              </div>
              <div>
                <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Number of Members</label>
                <input className="input" type="number" min="2" placeholder="2" value={newGroup.members} onChange={e => setNewGroup(g => ({ ...g, members: e.target.value }))} />
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>Create Group</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
