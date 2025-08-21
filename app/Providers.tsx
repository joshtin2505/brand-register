import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";
import { Toaster } from "sonner";

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <Toaster richColors position="top-center" />
      {children}
    </SidebarProvider>
  );
}

export default Providers;
