"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Home() {
  const [mode, setMode] = useState<"login" | "register">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit() {
    setError("")
    setLoading(true)
    const res = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    setLoading(false)
    if (data.error) return setError(data.error)
    localStorage.setItem("token", data.token)
    router.push("/dashboard")
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "24px" }}>
      {/* Background orbs */}
      <div className="orb" style={{ width: 500, height: 500, background: "#FF2D55", top: -100, left: -100 }} />
      <div className="orb" style={{ width: 500, height: 500, background: "#0066FF", bottom: -100, right: -100 }} />

      <div style={{ width: "100%", maxWidth: 400, position: "relative", zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: "var(--gradient)", WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>
            <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 32 }}>snip</span>
            <span style={{ fontFamily: "Syne", fontWeight: 400, fontSize: 32, opacity: 0.7 }}>/ly</span>
          </div>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 6 }}>
            Shorten. Share. Track.
          </p>
        </div>

        {/* Card */}
        <div className="glass" style={{ padding: 32 }}>
          {/* Toggle */}
          <div style={{
            display: "flex", background: "rgba(255,255,255,0.04)",
            borderRadius: 10, padding: 4, marginBottom: 28
          }}>
            {(["login", "register"] as const).map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                flex: 1, padding: "8px 0", borderRadius: 8, border: "none",
                background: mode === m ? "var(--gradient)" : "transparent",
                color: mode === m ? "white" : "var(--muted)",
                fontFamily: "Syne", fontWeight: 600, fontSize: 13,
                cursor: "pointer", transition: "all 0.2s",
                textTransform: "capitalize", letterSpacing: "0.03em"
              }}>
                {m}
              </button>
            ))}
          </div>

          {/* Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500, display: "block", marginBottom: 6, letterSpacing: "0.05em", textTransform: "uppercase" }}>Email</label>
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500, display: "block", marginBottom: 6, letterSpacing: "0.05em", textTransform: "uppercase" }}>Password</label>
              <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSubmit()} />
            </div>

            {error && (
              <p style={{ color: "#FF2D55", fontSize: 13, textAlign: "center" }}>{error}</p>
            )}

            <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ marginTop: 6 }}>
              {loading ? "..." : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}