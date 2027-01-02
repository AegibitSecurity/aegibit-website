"use client";

import { useEffect, useState } from "react";

/**
 * /dashboard/acquisition, where visitors and enquiries come from.
 *
 * Reads /api/admin/acquisition and shows visitors, enquiries and the
 * enquiry rate per channel, plus AI assistants, countries and landing
 * pages. Counts only. Auth: cookie session (proxy + requireAdmin).
 */

interface Row {
  visitors: number;
  enquiries: number;
}
interface Data {
  days: number;
  visitors: number;
  enquiries: number;
  unattributed_enquiries: number;
  channels: Array<Row & { channel: string; label: string; conversion_pct: number }>;
  ai_assistants: Array<Row & { host: string }>;
  countries: Array<Row & { country: string }>;
  landing_pages: Array<Row & { page: string }>;
  content?: Row;
  content_pages?: Array<Row & { page: string }>;
}

const WINDOWS = [
  { value: 7, label: "Last 7 days" },
  { value: 28, label: "Last 28 days" },
  { value: 90, label: "Last 90 days" },
];

const card: React.CSSProperties = {
  background: "#0A0A0B",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 12,
  padding: 20,
};
const th: React.CSSProperties = {
  textAlign: "left",
  fontSize: 11,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#71717A",
  padding: "8px 10px",
  fontWeight: 500,
};
const td: React.CSSProperties = { padding: "10px", fontSize: 14, color: "#E4E4E7", borderTop: "1px solid rgba(255,255,255,0.06)" };
const num: React.CSSProperties = { ...td, textAlign: "right", fontVariantNumeric: "tabular-nums" };

function Table({ title, note, head, rows }: { title: string; note?: string; head: string; rows: Array<{ name: string } & Row> }) {
  return (
    <section style={card}>
      <h2 style={{ fontSize: 15, fontWeight: 600, color: "#fff", margin: 0 }}>{title}</h2>
      {note && <p style={{ fontSize: 12, color: "#71717A", margin: "6px 0 0" }}>{note}</p>}
      {rows.length === 0 ? (
        <p style={{ fontSize: 13, color: "#71717A", marginTop: 14 }}>Nothing recorded in this period.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12 }}>
          <thead>
            <tr>
              <th style={th}>{head}</th>
              <th style={{ ...th, textAlign: "right" }}>Visitors</th>
              <th style={{ ...th, textAlign: "right" }}>Enquiries</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <td style={{ ...td, wordBreak: "break-word" }}>{r.name}</td>
                <td style={num}>{r.visitors}</td>
                <td style={num}>{r.enquiries}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default function AcquisitionDashboard() {
  const [days, setDays] = useState(28);
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/admin/acquisition?days=${days}`, { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(res.status === 401 ? "Please sign in again." : "Could not load the report.");
        return (await res.json()) as Data;
      })
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setError(null);
        }
      })
      .catch((e: Error) => {
        if (!cancelled) setError(e.message);
      });
    return () => {
      cancelled = true;
    };
  }, [days]);

  const loading = !error && (!data || data.days !== days);

  return (
    <div style={{ padding: 24, maxWidth: 1100, margin: "0 auto", color: "#fff" }}>
      <header style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-end", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, margin: 0 }}>Acquisition channels</h1>
          <p style={{ fontSize: 13, color: "#A1A1AA", margin: "6px 0 0", maxWidth: 640 }}>
            Where visitors and enquiries come from, based on the first page view of each visit. Counts only.
          </p>
        </div>
        <div role="group" aria-label="Reporting period" style={{ display: "flex", gap: 6 }}>
          {WINDOWS.map((w) => (
            <button
              key={w.value}
              type="button"
              onClick={() => setDays(w.value)}
              aria-pressed={days === w.value}
              style={{
                padding: "8px 12px",
                borderRadius: 8,
                fontSize: 13,
                cursor: "pointer",
                border: "1px solid rgba(255,255,255,0.12)",
                background: days === w.value ? "#F97316" : "transparent",
                color: days === w.value ? "#000" : "#E4E4E7",
              }}
            >
              {w.label}
            </button>
          ))}
        </div>
      </header>

      {error && <p role="alert" style={{ color: "#FCA5A5", fontSize: 14 }}>{error}</p>}
      {loading && <p style={{ color: "#71717A", fontSize: 14 }}>Loading...</p>}

      {data && !error && (
        <div style={{ display: "grid", gap: 16, opacity: loading ? 0.5 : 1 }}>
          <section style={card}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 32 }}>
              <div>
                <div style={{ fontSize: 28, fontWeight: 600 }}>{data.visitors}</div>
                <div style={{ fontSize: 12, color: "#71717A" }}>Visitors</div>
              </div>
              <div>
                <div style={{ fontSize: 28, fontWeight: 600 }}>{data.enquiries}</div>
                <div style={{ fontSize: 12, color: "#71717A" }}>Enquiries</div>
              </div>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
              <thead>
                <tr>
                  <th style={th}>Channel</th>
                  <th style={{ ...th, textAlign: "right" }}>Visitors</th>
                  <th style={{ ...th, textAlign: "right" }}>Enquiries</th>
                  <th style={{ ...th, textAlign: "right" }}>Enquiry rate</th>
                </tr>
              </thead>
              <tbody>
                {data.channels.map((c) => (
                  <tr key={c.channel}>
                    <td style={td}>{c.label}</td>
                    <td style={num}>{c.visitors}</td>
                    <td style={num}>{c.enquiries}</td>
                    <td style={num}>{c.visitors > 0 ? `${c.conversion_pct}%` : "n/a"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {data.unattributed_enquiries > 0 && (
              <p style={{ fontSize: 12, color: "#71717A", marginTop: 12 }}>
                {data.unattributed_enquiries} enquiries could not be linked to a visit (tracking declined or blocked), so they are not in the table.
              </p>
            )}
          </section>

          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
            <Table
              title="AI assistants"
              note="Visits that arrived from an AI assistant. Many AI apps do not pass a referrer, so the true number is higher."
              head="Assistant"
              rows={data.ai_assistants.map((r) => ({ name: r.host, visitors: r.visitors, enquiries: r.enquiries }))}
            />
            <Table
              title="Countries"
              head="Country"
              rows={data.countries.map((r) => ({ name: r.country, visitors: r.visitors, enquiries: r.enquiries }))}
            />
          </div>
          <Table
            title="Landing pages"
            note="The first page of each visit."
            head="Page"
            rows={data.landing_pages.map((r) => ({ name: r.page, visitors: r.visitors, enquiries: r.enquiries }))}
          />
          <Table
            title="Articles and guides"
            note={`Visits that began on an article, guide, comparison or reference page: ${data.content?.visitors ?? 0} visitors, ${data.content?.enquiries ?? 0} enquiries in this period.`}
            head="Page"
            rows={(data.content_pages ?? []).map((r) => ({ name: r.page, visitors: r.visitors, enquiries: r.enquiries }))}
          />
        </div>
      )}
    </div>
  );
}
