"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

type Link = {
  id: string
  url: string
  code: string
  clicks: number
  createdAt: string
}

export default function Dashboard() {
  const [links, setLinks] = useState<Link[]>([])
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [copied, setCopied] = useState<string | null>(null)
  const router = useRouter()

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null

  useEffect(() => {
    if (!token) { router.push("/"); return }
    fetch("/api/links", { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(data => { setLinks(data); setFetching(false) })
  }, [])

  async function createLink() {
    if (!url) return
    setLoading(true)
    const res = await fetch("/api/links", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ url }),
    })
    const link = await res.json()
    setLinks(prev => [link, ...prev])
    setUrl("")
    setLoading(false)
  }

  function copy(code: string) {
    navigator.clipboard.writeText(`${window.location.origin}/${code}`)
    setCopied(code)
    setTimeout(() => setCopied(null), 2000)
  }

  function logout() {
    localStorage.removeItem("token")
    router.push("/")
  }

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      <div className="orb" style={{ width: 600, height: 600, background: "#FF2D55", top: -200, right: -200 }} />
      <div className="orb" style={{ width: 500, height: 500, background: "#0066FF", bottom: -100, left: -100 }} />

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 24px", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 40 }}>
          <div style={{
            background: "var(--gradient)", WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>
            <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 24 }}>snip/ly</span>
          </div>
          <button onClick={logout} style={{
            background: "transparent", border: "1px solid var(--border)",
            borderRadius: 8, color: "var(--muted)", fontFamily: "DM Sans",
            fontSize: 13, padding: "7px 16px", cursor: "pointer",
            transition: "border-color 0.2s, color 0.2s"
          }}>
            Sign out
          </button>
        </div>

        {/* Create link */}
        <div className="glass" style={{ padding: 24, marginBottom: 32 }}>
          <p style={{ fontFamily: "Syne", fontWeight: 600, fontSize: 13, color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>New short link</p>
          <div style={{ display: "flex", gap: 10 }}>
            <input
              placeholder="https://your-long-url.com"
              value={url}
              onChange={e => setUrl(e.target.value)}
              onKeyDown={e => e.key === "Enter" && createLink()}
              style={{ flex: 1 }}
            />
            <button className="btn-primary" onClick={createLink} disabled={loading}
              style={{ width: "auto", padding: "12px 24px", whiteSpace: "nowrap" }}>
              {loading ? "..." : "Shorten"}
            </button>
          </div>
        </div>

        {/* Links list */}
        <div>
          <p style={{ fontFamily: "Syne", fontWeight: 600, fontSize: 13, color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
            Your links {!fetching && `· ${links.length}`}
          </p>

          {fetching ? (
            <p style={{ color: "var(--muted)", textAlign: "center", padding: 40 }}>Loading...</p>
          ) : links.length === 0 ? (
            <div className="glass" style={{ padding: 40, textAlign: "center" }}>
              <p style={{ color: "var(--muted)", fontSize: 15 }}>No links yet — create your first one above.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {links.map(link => (
                <div key={link.id} className="glass" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                      <span style={{
                        background: "var(--gradient)", WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent", backgroundClip: "text",
                        fontFamily: "Syne", fontWeight: 700, fontSize: 15
                      }}>
                        /{link.code}
                      </span>
                      <span style={{
                        fontSize: 11, color: "var(--muted)", background: "rgba(255,255,255,0.06)",
                        padding: "2px 8px", borderRadius: 20, whiteSpace: "nowrap"
                      }}>
                        {link.clicks} {link.clicks === 1 ? "click" : "clicks"}
                      </span>
                    </div>
                    <p style={{ color: "var(--muted)", fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {link.url}
                    </p>
                  </div>
                  <button onClick={() => copy(link.code)} style={{
                    background: copied === link.code ? "rgba(0,255,128,0.1)" : "rgba(255,255,255,0.06)",
                    border: `1px solid ${copied === link.code ? "rgba(0,255,128,0.3)" : "var(--border)"}`,
                    borderRadius: 8, color: copied === link.code ? "#00FF80" : "var(--muted)",
                    fontFamily: "DM Sans", fontSize: 12, padding: "6px 14px",
                    cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap"
                  }}>
                    {copied === link.code ? "Copied!" : "Copy"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}