"use client"
import * as React from "react"
import { BriefcaseBusinessIcon, CalendarCogIcon } from "lucide-react"
import  Image from "next/image"
import { NavMain } from "@/app/(admin-pages)/(dashboard)/dashboard/components/nav-main"
import { NavUser } from "@/app/(admin-pages)/(dashboard)/dashboard/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { Session } from "@/lib/auth-types"
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Job Section",
      url: "/dashboard",
      icon: BriefcaseBusinessIcon,
    },
    {
      title: "Events Section",
      url: "/dashboard/events",
      icon: CalendarCogIcon,
    },
  ],

}

export function AppSidebar({ session, ...props }: React.ComponentProps<typeof Sidebar> & { session: Session | null }) {
  
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5 hover:bg-transparent"
            >
              <Link href="#">
              <Image 
              src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/roshai-logo-white.webp" 
              width={3508} 
              height={1080} 
              className="w-30"
              alt="RoshAi Company Logo"
              priority
            />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain}/>
      </SidebarContent>
      <SidebarFooter>
        <NavUser session={session} />
      </SidebarFooter>
    </Sidebar>
  )
}
