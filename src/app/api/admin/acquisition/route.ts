import { NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase-admin";
import { requireAdmin } from "@/lib/auth";
import { summarizeAcquisition, type VisitorRow } from "@/lib/acquisition";

export const dynamic = "force-dynamic";

/**
 * /api/admin/acquisition, visitors and enquiries by acquisition channel.
 *
 * Auth: cookie session (sign in at /admin/login).
 *
 * Answers "where do visitors and enquiries come from": search engines,
 * AI assistants, directories, social, email, tagged campaigns, other
 * websites or direct. Also by country and landing page. Read only.
 * Returns counts and hostnames only, never emails or IP addresses.
 *
 * Query: ?days=7 | 28 | 90 (default 28).
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const ALLOWED_DAYS = [7, 28, 90];
const VISITOR_COLUMNS = "id, referrer, utm_source, utm_medium, country, landing_page";

export async function GET(request: Request) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const asked = Number(new URL(request.url).searchParams.get("days"));
  const days = ALLOWED_DAYS.includes(asked) ? asked : 28;
  const since = new Date(Date.now() - days * DAY_MS).toISOString();
  const supabase = getServiceClient();

  const [visitorsRes, leadsRes] = await Promise.all([
    supabase.from("visitors").select(VISITOR_COLUMNS).gte("created_at", since).limit(50000),
    supabase.from("leads").select("visitor_id").gte("created_at", since).limit(5000),
  ]);
  if (visitorsRes.error || leadsRes.error) {
    return NextResponse.json({ error: "query failed" }, { status: 500 });
  }

  const visitors = (visitorsRes.data ?? []) as VisitorRow[];
  const leads = (leadsRes.data ?? []) as Array<{ visitor_id: string | null }>;

  // Enquiries from people whose first visit was before the window.
  const seen = new Set(visitors.map((v) => v.id));
  const missing = [...new Set(leads.map((l) => l.visitor_id).filter((id): id is string => !!id && !seen.has(id)))];
  let earlier: VisitorRow[] = [];
  if (missing.length > 0) {
    const earlierRes = await supabase.from("visitors").select(VISITOR_COLUMNS).in("id", missing.slice(0, 500));
    if (!earlierRes.error) earlier = (earlierRes.data ?? []) as VisitorRow[];
  }

  return NextResponse.json(
    { days, since, ...summarizeAcquisition(visitors, leads, earlier) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
