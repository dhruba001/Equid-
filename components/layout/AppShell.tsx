"use client";
import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);

  const toggleDark = () => {
    setDark((d) => {
      const next = !d;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  return (
    <div className="app-shell">
      <Sidebar dark={dark} onToggleDark={toggleDark} />
      <div className="main-area">
        {/* Topbar */}
        <header className="topbar">
          <div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              April 2025
            </div>
            <div style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text)", marginTop: 2 }}>
              Good morning, Dhruba 👋
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              style={{ padding: "8px 16px", background: "var(--primary)", color: "white", borderRadius: 10, border: "none", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}
            >
              ＋ Add Entry
            </button>
            <div className="avatar">D</div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-content fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
