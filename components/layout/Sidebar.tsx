"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard",    icon: "⊞",  label: "Dashboard"   },
  { href: "/expenses",     icon: "💳",  label: "Expenses"    },
  { href: "/income",       icon: "💰",  label: "Income"      },
  { href: "/groups",       icon: "👥",  label: "Groups"      },
  { href: "/friends",      icon: "🤝",  label: "Friends"     },
  { href: "/activity",     icon: "📋",  label: "Activity"    },
];

const settingsItems = [
  { href: "/profile",      icon: "👤",  label: "Profile"     },
  { href: "/settings",     icon: "⚙️",  label: "Settings"    },
];

interface SidebarProps {
  dark: boolean;
  onToggleDark: () => void;
}

export default function Sidebar({ dark, onToggleDark }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <span>Equid</span>
        <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: 4, fontWeight: 500 }}>
          Flawless splits. Complete finances.
        </p>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">Main</div>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-item ${pathname === item.href ? "active" : ""}`}
          >
            <span style={{ fontSize: "1rem" }}>{item.icon}</span>
            {item.label}
          </Link>
        ))}

        <div className="nav-section-label" style={{ marginTop: 8 }}>Account</div>
        {settingsItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-item ${pathname === item.href ? "active" : ""}`}
          >
            <span style={{ fontSize: "1rem" }}>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Footer: theme toggle + user chip */}
      <div className="sidebar-footer">
        <button
          onClick={onToggleDark}
          className="nav-item"
          style={{ width: "100%", marginBottom: 8 }}
        >
          <span>{dark ? "☀️" : "🌙"}</span>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
        <Link href="/profile" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, background: "var(--primary-glow)", cursor: "pointer" }}>
            <div className="avatar" style={{ width: 32, height: 32, fontSize: "0.8rem" }}>D</div>
            <div>
              <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text)" }}>Dhruba</div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>+91 98765 43210</div>
            </div>
          </div>
        </Link>
      </div>
    </aside>
  );
}
