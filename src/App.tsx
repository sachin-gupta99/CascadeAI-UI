import { Outlet } from "react-router-dom";
import { AppHeader } from "@/components/layout/app-header";
import { PageContainer } from "@/components/layout/page-container";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <PageContainer>
        <Outlet />
      </PageContainer>
      <Toaster />
    </div>
  );
}
