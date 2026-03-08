import AdminSidebar from '@/components/admin/AdminSidebar'

export const metadata = {
  title: 'Admin Dashboard - Uganda Education Bridge',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200" data-admin="true">
      <AdminSidebar />
      <div className="ml-[280px] min-h-screen p-6 transition-all duration-300">
        {children}
      </div>
    </div>
  )
}

