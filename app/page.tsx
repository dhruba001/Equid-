"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000)); // mock delay
    router.push(`/otp?phone=${encodeURIComponent(phone)}`);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)", padding: 24 }}>
      {/* Background Grid */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: "radial-gradient(circle at 25% 25%, rgba(30,64,175,0.08) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(59,130,246,0.06) 0%, transparent 50%)", pointerEvents: "none" }} />

      <div style={{ width: "100%", maxWidth: 420, position: "relative" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: "3rem", fontWeight: 900, letterSpacing: "-0.05em", background: "linear-gradient(135deg, #1E40AF, #3B82F6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "inline-block" }}>
            Equid
          </div>
          <p style={{ color: "var(--text-muted)", marginTop: 8, fontSize: "0.95rem" }}>
            Flawless splits. Complete finances.
          </p>
        </div>

        {/* Card */}
        <div className="card" style={{ padding: 36 }}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text)", marginBottom: 6 }}>
            Welcome back
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: 28 }}>
            Enter your phone number to receive a one-time password.
          </p>

          <form onSubmit={handleSendOtp}>
            <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 8 }}>
              Phone Number
            </label>
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              <div style={{ padding: "11px 14px", background: "var(--bg-input)", border: "1px solid var(--border)", borderRadius: 10, fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
                🇮🇳 +91
              </div>
              <input
                className="input"
                type="tel"
                placeholder="98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                maxLength={10}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "100%", justifyContent: "center", padding: "13px 20px", fontSize: "0.95rem" }}
              disabled={loading || phone.length < 10}
            >
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block" }} />
                  Sending OTP…
                </span>
              ) : "Send OTP →"}
            </button>
          </form>

          <div className="divider" />
          <p style={{ textAlign: "center", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            New here?{" "}
            <a href="/signup" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>Create account</a>
          </p>
        </div>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: "0.78rem", color: "var(--text-light)" }}>
          By continuing, you agree to Equid's Terms of Service & Privacy Policy.
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
