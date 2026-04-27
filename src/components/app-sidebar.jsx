"use client"

import * as React from "react"
import {
  ArrowUpCircleIcon,
  BarChart3Icon,
  FileTextIcon,
  LayoutDashboardIcon,
  NetworkIcon,
  LaptopIcon,
  ShieldCheckIcon,
  HistoryIcon,
  SettingsIcon,
  HelpCircleIcon,
  SearchIcon,
  SparklesIcon,
  BrainCircuitIcon,
  BotIcon,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavAI } from "@/components/nav-ai"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Ahmad Kamaludin",
    email: "Network Administrator",
    avatar: "/avatars/kamal.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      icon: LayoutDashboardIcon,
    },
    {
      title: "Network Topology",
      url: "/topology",
      icon: NetworkIcon,
    },
    {
      title: "Active Devices",
      url: "/devices",
      icon: LaptopIcon,
    },
    {
      title: "Traffic Analytics",
      url: "/traffic",
      icon: BarChart3Icon,
    },
    {
      title: "Security & Firewall",
      url: "/security",
      icon: ShieldCheckIcon,
    },
    {
      title: "System Logs",
      url: "/logs",
      icon: HistoryIcon,
    },
  ],
  navAI: [
    {
      title: "AI Insights",
      url: "/ai-insights",
      icon: SparklesIcon,
    },
    {
      title: "Anomaly Detection",
      url: "/anomalies",
      icon: BrainCircuitIcon,
    },
    {
      title: "Network Bot",
      url: "/bot",
      icon: BotIcon,
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "/settings",
      icon: SettingsIcon,
    },
    {
      title: "Get Help",
      url: "/help",
      icon: HelpCircleIcon,
    },
    {
      title: "Search",
      url: "/search",
      icon: SearchIcon,
    },
  ],
}

export function AppSidebar({
  ...props
}) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:!p-1.5">
              <a href="#">
                <ArrowUpCircleIcon className="h-5 w-5" />
                <span className="text-base font-semibold">Dashboard Monitor</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavAI items={data.navAI} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
