import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/ui/AppSidebar";
import { Outlet } from "react-router-dom";
import Inbox from "./Inbox";

export default function DashboardLayout() {
  return (
    <SidebarProvider >
      <div className="flex h-screen">
        <AppSidebar />  {/* Updated Sidebar */}

        <div className="flex-1 p-4 overflow-auto">
          <Outlet />   {/* Nested route content */}
          
        </div>
      </div>
    </SidebarProvider>
  );
}
