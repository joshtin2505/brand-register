"use client";

import {
  IconDashboard,
  IconHelp,
  IconPlus,
  IconSettings,
} from "@tabler/icons-react";
import * as React from "react";

import { NavGroup } from "@/components/nav-group";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";

const data = {
  user: {
    name: "Joshtindev",
    email: "justincastro2505@gmail.com",
    avatar: "/avatars/joshtindev.webp",
  },
  dashboard: {
    title: "Dashboard",
    items: [
      {
        name: "Panel",
        url: "/dashboard/panel",
        icon: IconDashboard,
      },
    ],
  },
  services: {
    title: "Servicios",
    items: [
      {
        name: "Registro de marca",
        url: "/services/brand-reg",
        icon: IconPlus,
      },
    ],
  },
  navSecondary: [
    {
      title: "Configuración",
      url: "#",
      icon: IconSettings,
    },
    {
      title: "Obtener ayuda",
      url: "#",
      icon: IconHelp,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <a href="#">
              <Image
                src="/signalogo.webp"
                alt="Brand Logo"
                className="h-8 w-auto"
                width={100}
                height={100}
              />
            </a>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavGroup title={data.dashboard.title} items={data.dashboard.items} />
        <NavGroup title={data.services.title} items={data.services.items} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
