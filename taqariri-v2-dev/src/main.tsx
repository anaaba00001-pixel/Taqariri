import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { Layout, Workspace, Notice } from "./components/Layout";
import { Home, Pricing, Auth } from "./pages/Public";
import { Dashboard, Reports, Billing, Settings } from "./pages/Customer";
import { Admin } from "./pages/Admin";
import { useApi, type Account, type Status } from "./lib/api";
import "./style.css";

function Protected({ children }: { children: React.ReactNode }) {
  const { data, loading } = useApi<Account>("account");
  const status = useApi<Status>("status");
  if (status.loading) return <main className="page"><Notice>جارٍ التحقق من الخدمة...</Notice></main>;
  if (loading) return <main className="page"><Notice>جارٍ التحقق من الجلسة...</Notice></main>;
  if (!data?.authenticated && status.data?.auth_enabled !== false) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
function OwnerOnly({ children }: { children: React.ReactNode }) {
  const { data, loading } = useApi<Account>("account");
  if (loading) return <main className="page"><Notice>جارٍ التحقق من الصلاحيات...</Notice></main>;
  if (!data?.authenticated || !data.admin) return <main className="page"><h1>غير مصرح</h1><Notice>هذه المنطقة خاصة بمالك المنصة.</Notice><Link className="btn secondary" to="/app">العودة لمساحة العميل</Link></main>;
  return <>{children}</>;
}
createRoot(document.getElementById("root")!).render(<React.StrictMode><BrowserRouter><Routes><Route element={<Layout />}><Route index element={<Home />} /><Route path="pricing" element={<Pricing />} /><Route path="login" element={<Auth mode="login" />} /><Route path="register" element={<Auth mode="signup" />} /><Route path="forgot" element={<Auth mode="forgot" />} /><Route path="app" element={<Protected><Workspace /></Protected>}><Route index element={<Dashboard />} /><Route path="reports" element={<Reports />} /><Route path="billing" element={<Billing />} /><Route path="settings" element={<Settings />} /></Route><Route path="admin" element={<OwnerOnly><Admin /></OwnerOnly>} /><Route path="*" element={<main className="page"><h1>الصفحة غير موجودة</h1><Link to="/">العودة للرئيسية</Link></main>} /></Route></Routes></BrowserRouter></React.StrictMode>);
