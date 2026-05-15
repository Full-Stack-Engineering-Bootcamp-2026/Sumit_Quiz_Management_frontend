import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import { NavLink, useNavigate } from "react-router-dom";



type SidebarProps = {
  open: boolean;

  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const menu = [
  {
    name: "Dashboard",
  
    path: "/staff-dashboard",
  },

  {
    name: "Ward Control",

    path: "/staff/discharge",
  },


];

export default function AppSidebar({ open, setOpen }: SidebarProps) {
  const navigate = useNavigate();


  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <Sidebar
        collapsible="none"
        className={cn(
          "fixed top-0 left-0 z-50 h-screen w-[260px] bg-[#FAFAFA] border-r transition-transform duration-300 ease-in-out shrink-0",
          open ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0 lg:static",
        )}
      >
        <SidebarContent className="p-0 ">
          <div className="lg:hidden flex items-center justify-between p-5 border-b h-[61px]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1E40AF] rounded-md flex items-center justify-center shrink-0">
              </div>

              <div className="flex flex-col leading-tight">
                <h2 className="text-xl font-bold text-[#00288E]">BedWatch</h2>

                <p className="text-[11px] text-muted-foreground tracking-wide">
                  Operational Control
                </p>
              </div>
            </div>
          </div>

      
        </SidebarContent>

        <SidebarFooter />
      </Sidebar>
    </>
  );
}
