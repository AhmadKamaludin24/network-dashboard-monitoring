import { Outlet } from "react-router-dom"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import {
    SidebarInset,
    SidebarProvider,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function MainLayout() {
    return (
        <TooltipProvider>
            <SidebarProvider
                style={{
                    "--sidebar-width": "18rem",
                    "--header-height": "3rem",
                }}
            >
                <AppSidebar variant="inset" />

                <SidebarInset>
                    <SiteHeader />


                    <Outlet />
                </SidebarInset>
            </SidebarProvider>
        </TooltipProvider>
    )
}