import { useState } from "react";
import { api, useApi } from "../lib/api";
import { Notice } from "../components/Layout";

type Overview = { counts: Record<string, number>; plans: Array<{ id: string; name: string; subscribers: number; price_halalas: number }>; };
type AdminData = { users: Array<{ id: string; email: string; display_name: string; role: string; paid_plan: string | null; reports: number; open_tickets: number }>; };
const labels: Record<string, string> = { users: "المستخدمون", paid_subscribers: "المشتركون", expired_subscriptions: "اشتراكات منتهية", reports: "التقارير", paid_invoices: "الفواتير", paid_halalas: "الإيرادات (هللة)", trials: "التجارب", open_support: "طلبات دعم مفتوحة", errors: "الأخطاء" };
export function Admin() {
  const [tab, setTab] = useState("overview");
  const [refresh, setRefresh] = useState(0);
  const endpoint = tab === "overview" ? "admin/overview" : "admin/" + tab;
  const { data, error, loading } = useApi<Overview & AdminData & Record<string, unknown>>(endpoint + "?refresh=" + refresh);
  const tabs = [["overview", "الإحصائيات"], ["users", "المستخدمون"], ["plans", "الباقات"], ["billing", "الفواتير"], ["templates", "القوالب"], ["support", "الدعم"], ["activity", "النشاط"], ["logs", "الأخطاء"], ["security", "الأمان"]];
  return <main className="page admin"><div className="pagehead"><div><span className="eyebrow">منطقة المالك</span><h1>لوحة الإدارة</h1><p>بيانات فعلية من الخادم، ولا تظهر للعملاء.</p></div><button className="btn secondary" onClick={() => setRefresh((x) => x + 1)}>تحديث</button></div><div className="admin-tabs">{tabs.map(([id, label]) => <button key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}>{label}</button>)}</div>{loading && <Notice>جارٍ التحميل...</Notice>}{error && <Notice>تعذر تحميل بيانات الإدارة ({error}).</Notice>}{data && tab === "overview" && <><div className="feature-grid">{Object.entries(data.counts).map(([key, value]) => <article className="panel" key={key}><p>{labels[key] || key}</p><h2>{key === "paid_halalas" ? (value / 100).toFixed(2) + " ر.س" : value}</h2></article>)}</div><div className="panel mt-6"><h2>المشتركون حسب الباقة</h2>{data.plans.map((p) => <p key={p.id}>{p.name}: {p.subscribers}</p>)}</div></>}{data && tab === "users" && <div className="panel table-wrap"><table><thead><tr><th>البريد</th><th>الدور</th><th>الباقة</th><th>التقارير</th><th>الدعم</th></tr></thead><tbody>{data.users?.map((u) => <tr key={u.id}><td>{u.email}</td><td>{u.role}</td><td>{u.paid_plan || "مجانية"}</td><td>{u.reports}</td><td>{u.open_tickets}</td></tr>)}</tbody></table></div>}{data && tab !== "overview" && tab !== "users" && <pre className="panel data-block">{JSON.stringify(data, null, 2)}</pre>}</main>;
}

