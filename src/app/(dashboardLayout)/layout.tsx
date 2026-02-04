import DashboardSidebar from "@/Sidebar/DashboardSidebar";
import DashboardHeader from "@/Sidebar/DashboardHeader";
import { DUMMY_USER } from "@/lib/dummyAuth";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-muted/10">
      <DashboardSidebar role={DUMMY_USER.role} />

      <div className="flex flex-col flex-1">
        <DashboardHeader userData={DUMMY_USER} />

        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>

    </div>
  );
}