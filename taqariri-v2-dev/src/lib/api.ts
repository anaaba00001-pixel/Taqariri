import { useEffect, useState } from "react";

export type Invoice = { number: string; issued_at: string; amount_halalas: number; status: string };
export type Plan = { id: string; name: string; price_halalas: number; billing_period: string; report_limit?: number; folder_limit?: number; storage_limit_bytes?: number; cloud_reports?: number; cloud_backups?: number; cloud_images?: number };
export type Account = { authenticated: false } | { authenticated: true; user: { id: string; name: string; email: string }; admin: boolean; role: "owner" | "client"; subscription: { name: string; status: string; ends_at: string | null; source?: string }; invoices: Invoice[]; test_receipts?: unknown[] };
export type Status = { auth_enabled: boolean; checkout_enabled: boolean; test_checkout_enabled: boolean; api_rate_limit_enabled?: boolean };
export class ApiError extends Error { status: number; constructor(status: number) { super(String(status)); this.status = status; } }
export async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(path.startsWith("/api/") ? path : "/api/" + path, { credentials: "same-origin", cache: "no-store", ...options });
  if (!response.ok) throw new ApiError(response.status);
  return response.json() as Promise<T>;
}
export function useApi<T>(path: string) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setData(undefined); setError("");
    api<T>(path, { signal: controller.signal }).then(setData).catch((e: unknown) => {
      if (e instanceof DOMException && e.name === "AbortError") return;
      setError(e instanceof ApiError ? e.status.toString() : "network");
    }).finally(() => setLoading(false));
    return () => controller.abort();
  }, [path]);
  return { data, error, loading };
}
