"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

type Result = { id: string; url: string; short: string; qr: string };
type Stats = { state: "loading" } | { state: "error" } | { state: "ok"; total: number };

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [png, setPng] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const [stats, setStats] = useState<Stats>({ state: "loading" });

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setStats({ state: "ok", total: d.total }))
      .catch(() => setStats({ state: "error" }));
  }, [result]);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setCopied("idle");
    try {
      const res = await fetch("/api/qr", { method: "POST", body: JSON.stringify({ url: input }) });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) throw new Error("Terlalu banyak permintaan. Tunggu satu menit, lalu coba lagi.");
      if (res.status === 400) throw new Error("Link tidak valid. Pakai link lengkap yang diawali https:// atau http://.");
      if (!res.ok) throw new Error("Server sedang bermasalah, QR belum bisa dibuat. Coba lagi beberapa menit lagi.");
      setResult(data);
      setPng(await QRCode.toDataURL(data.short, { width: 480, margin: 2, color: { dark: "#161616", light: "#ffffff" } }));
    } catch (err) {
      setResult(null);
      setError(err instanceof Error && err.message !== "Failed to fetch" ? err.message : "Server tidak bisa dihubungi. Cek koneksi internetmu, lalu coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  async function copy() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.short);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return (
    <div className="page">
      <header>
        <a className="brand" href="/">
          <img src="/logo.svg" alt="" width={28} height={28} />
          qrpop
        </a>
      </header>

      <main>
        <h1>Ubah link jadi QR.</h1>
        <p className="lede">Tempel link, QR langsung jadi. Tanpa daftar akun.</p>

        <form onSubmit={generate} aria-busy={loading}>
          <label htmlFor="url">Link tujuan</label>
          <div className="row">
            <input id="url" type="url" required inputMode="url" autoComplete="url" placeholder="https://" value={input} onChange={(e) => setInput(e.target.value)} />
            <button className="btn" disabled={loading}>{loading ? "Membuat QR..." : "Buat QR"}</button>
          </div>
          {error ? (
            <p className="err" role="alert">{error}</p>
          ) : (
            !result && <p className="hint">QR aktif selama masih di-scan. Kalau 90 hari tidak ada yang scan, QR nonaktif. Buat lagi dengan link yang sama untuk menyalakannya.</p>
          )}
        </form>
      </main>

      {result && (
        <section className="result" aria-labelledby="hasil">
          {png && <img src={png} alt={`QR code menuju ${result.url}`} width={160} height={160} />}
          <div className="actions">
            <h2 id="hasil">QR siap</h2>
            <a className="short" href={result.short} target="_blank" rel="noreferrer">{result.short}</a>
            <div className="btns">
              <a className="btn" href={png} download={`qrpop-${result.id}.png`}>Unduh PNG</a>
              <a className="btn ghost" href={result.qr} download={`qrpop-${result.id}.svg`}>Unduh SVG</a>
              <button type="button" className="btn ghost" onClick={copy}>{copied === "ok" ? "Link tersalin" : "Salin link"}</button>
            </div>
            {copied === "fail" && <p className="hint" role="status">Browser ini tidak mengizinkan salin otomatis. Salin link di atas secara manual.</p>}
          </div>
        </section>
      )}

      <section className="api" aria-labelledby="api">
        <h2 id="api">Pakai lewat API</h2>
        <p>Gratis, tanpa kunci API. Batas 10 QR per menit per IP.</p>
        <pre>{`curl -X POST https://qrpop.vercel.app/api/qr \\
  -d '{"url":"https://contoh.com"}'

curl https://qrpop.vercel.app/api/stats`}</pre>
      </section>

      <footer>
        <span aria-live="polite">
          {stats.state === "loading" && "Menghitung QR..."}
          {stats.state === "error" && "Jumlah QR belum bisa dimuat."}
          {stats.state === "ok" && `${stats.total.toLocaleString("id-ID")} link sudah jadi QR`}
        </span>
        <a href="https://github.com/Curzyori/qrpop">Kode sumber di GitHub</a>
      </footer>
    </div>
  );
}
