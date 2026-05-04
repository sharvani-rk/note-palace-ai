import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, useSidebar,
} from "@/components/ui/sidebar";
import {
  Brain, Lock, Download, Share2, ImageUp, Bot, ImageIcon,
  StickyNote, ListTodo, FileUp, Video, LayoutDashboard,
} from "lucide-react";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Locked Modules", url: "/locked", icon: Lock },
  { title: "Downloadable", url: "/downloads", icon: Download },
  { title: "Shareable", url: "/shared", icon: Share2 },
  { title: "Image Update", url: "/image-update", icon: ImageUp },
  { title: "AI Chatbot", url: "/learn", icon: Bot },
  { title: "Image Generator", url: "/image-gen", icon: ImageIcon },
  { title: "Sticky Notes", url: "/sticky", icon: StickyNote },
  { title: "To-Do List", url: "/todos", icon: ListTodo },
  { title: "Notes / PDF to Video", url: "/pdfs", icon: FileUp },
  { title: "Video to Notes", url: "/video-notes", icon: Video },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { pathname } = useLocation();

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader className="border-b border-border">
        <div className="flex items-center gap-2 px-2 py-3">
          <div className="w-8 h-8 rounded-lg bg-hero-gradient flex items-center justify-center shadow-glow flex-shrink-0">
            <Brain className="w-4 h-4 text-primary-foreground" />
          </div>
          {!collapsed && <span className="font-heading font-bold text-foreground">UNI-NOTE-AI</span>}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <NavLink to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
