import AdminChrome from "@/components/admin/AdminChrome";

export const metadata = {
  title: "Admin | Aria",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function AdminLayout({ children }) {
  return <AdminChrome>{children}</AdminChrome>;
}
