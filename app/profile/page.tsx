"use client";
import { useState } from "react";
import { mockUser } from "@/lib/mockData";

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [user, setUser] = useState({ name: mockUser.name, phone: mockUser.phone, email: "dhruba@email.com", bio: "Building things. Splitting bills." });
  const [draft, setDraft] = useState(user);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setUser(draft);
    setEditing(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAvatarPreview(url);
  };

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text)", letterSpacing: "-0.02em" }}>Profile</h1>
        <p style={{ color: "var(--text-muted)", marginTop: 4, fontSize: "0.9rem" }}>Manage your personal information and preferences</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 24, alignItems: "start" }}>
        {/* Left: Avatar Card */}
        <div className="card" style={{ textAlign: "center" }}>
          {/* Avatar */}
          <div style={{ position: "relative", display: "inline-block", marginBottom: 20 }}>
            {avatarPreview
              ? <img src={avatarPreview} alt="Avatar" style={{ width: 100, height: 100, borderRadius: "50%", objectFit: "cover", border: "3px solid var(--primary)" }} />
              : <div style={{ width: 100, height: 100, borderRadius: "50%", background: "linear-gradient(135deg, #1E40AF, #3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", fontWeight: 900, color: "white", margin: "0 auto" }}>
                  {user.name[0]}
                </div>
            }
            <label htmlFor="avatar-upload" style={{ position: "absolute", bottom: 0, right: 0, width: 32, height: 32, borderRadius: "50%", background: "var(--primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "0.9rem", border: "2px solid var(--bg-card)" }}>
              📷
            </label>
            <input id="avatar-upload" type="file" accept="image/*" style={{ display: "none" }} onChange={handleAvatarChange} />
          </div>

          <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>{user.name}</div>
          <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 4 }}>{user.phone}</div>
          <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 20 }}>{user.email}</div>

          <div className="divider" />

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 4 }}>
            {[
              { label: "Groups",   value: "4" },
              { label: "Friends",  value: "4" },
              { label: "Expenses", value: "6" },
              { label: "Incomes",  value: "2" },
            ].map(s => (
              <div key={s.label} style={{ padding: "12px 8px", background: "var(--bg)", borderRadius: 10 }}>
                <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--primary)" }}>{s.value}</div>
                <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Edit Form */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
            <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text)" }}>Personal Information</h2>
            {!editing
              ? <button className="btn btn-ghost" onClick={() => { setDraft(user); setEditing(true); }}>✏️ Edit</button>
              : null
            }
          </div>

          {!editing ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { label: "Full Name",    value: user.name },
                { label: "Phone",        value: user.phone },
                { label: "Email",        value: user.email },
                { label: "Bio",          value: user.bio },
              ].map(f => (
                <div key={f.label}>
                  <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--text-muted)", marginBottom: 6 }}>{f.label}</div>
                  <div style={{ fontSize: "0.95rem", color: "var(--text)", fontWeight: 500 }}>{f.value}</div>
                  <div className="divider" style={{ marginTop: 16, marginBottom: 0 }} />
                </div>
              ))}
            </div>
          ) : (
            <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Full Name</label>
                  <input className="input" value={draft.name} onChange={e => setDraft(d => ({ ...d, name: e.target.value }))} />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Phone</label>
                  <input className="input" value={draft.phone} readOnly style={{ opacity: 0.6 }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Email</label>
                <input className="input" type="email" value={draft.email} onChange={e => setDraft(d => ({ ...d, email: e.target.value }))} />
              </div>
              <div>
                <label style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Bio</label>
                <input className="input" value={draft.bio} onChange={e => setDraft(d => ({ ...d, bio: e.target.value }))} />
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={() => setEditing(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>Save Changes</button>
              </div>
            </form>
          )}

          {/* Danger Zone */}
          <div className="divider" style={{ marginTop: 32 }} />
          <h3 style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--danger)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.06em" }}>Danger Zone</h3>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-danger-ghost" style={{ fontSize: "0.82rem" }}>Log Out</button>
            <button className="btn btn-danger-ghost" style={{ fontSize: "0.82rem" }}>Delete Account</button>
          </div>
        </div>
      </div>
    </div>
  );
}
