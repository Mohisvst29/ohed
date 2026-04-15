import { Suspense } from "react";
import AdminPanelAuth from "./adminpanel-auth";

export default function AdminPanelPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Suspense
        fallback={<div className="text-center py-8">جاري التحميل...</div>}
      >
        <AdminPanelAuth />
      </Suspense>
    </div>
  );
}
