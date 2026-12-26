import type { ReactNode } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useApi, type Account, type Status } from "../lib/api";

export function Brand() {
  return <Link to="/" className="brand" aria-label="تقاريري"><span className="brandmark">ت</span><span>تقاريري<small>Taqariri</small></span></Link>;
}
export function Layout() {
  const { data } = useApi<Status>("status");
  return <><div className="stage">بيئة تطوير مستقلة · لا تستخدم بيانات حقيقية · الدفع متوقف</div><header className="top"><Brand /><nav><NavLink to="/pricing">الباقات</NavLink><NavLink to="/login">دخول</NavLink><Link className="btn primary" to="/app">مساحة العميل</Link></nav></header><Outlet /><footer><Brand /><div><a href="/privacy.html">الخصوصية</a><a href="/terms.html">الشروط</a></div><small>{data ? "الخادم متصل" : "جارٍ التحقق من الخادم"}</small></footer></>;
}
export function Workspace() {
  const { data } = useApi<Account>("account");
  return <div className="workspace"><aside><div className="asidehead"><Brand /><small>مساحة العميل</small></div><nav>
    <NavLink end to="/app">نظرة عامة</NavLink><NavLink to="/app/reports">تقاريري</NavLink><a href="/editor.html?new=1">إنشاء تقرير</a><NavLink to="/app/billing">الاشتراك والفواتير</NavLink><NavLink to="/app/settings">الإعدادات</NavLink>{data?.authenticated && data.admin && <NavLink to="/admin">لوحة المالك</NavLink>}
  </nav><div className="asidebottom"><span className="avatar">ت</span><div>{data?.authenticated ? data.user.name : "زائر"}<small>{data?.authenticated ? "حساب مسجل" : "وضع محلي"}</small></div></div></aside><main className="content"><Outlet /></main></div>;
}
export function Notice({ children }: { children: ReactNode }) { return <div className="notice" role="status">{children}</div>; }
