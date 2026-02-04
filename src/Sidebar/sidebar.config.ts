import { SidebarSection } from "@/types/sidebar.types";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  ClipboardList,
  Pill,
  Activity,
  FileText,
  User,
  Contact,
  BanknoteArrowUp,
  MessageCircle,
  CircleCheckBig
} from "lucide-react";

export const SIDEBAR_CONFIG: SidebarSection[] = [
  {
    title: "TEACHER Panel",
    roles: ["TEACHER"],
    items: [
      {
        title: "Dashboard",
        url: "/teacher/overview",
        icon: LayoutDashboard,
      },
      {
        title: "My Classes",
        url: "/teacher/my-classes",
        icon: LayoutDashboard,
      }
      ,
      {
        title: "Maurita Topics",
        url: "/maurita-topics/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Grammar",
        url: "/grammar/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Announcements",
        url: "/announcements/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Profile & Settings",
        url: "/profile-settings/dashboard",
        icon: LayoutDashboard,
      }
    
    ],
  },
  {
    title: "STUDENT Panel",
    roles: ["STUDENT"],
    items: [
      {
        title: "Dashboard",
        url: "/student/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "My Classes",
        url: "/student/my-classes",
        icon: User,
      },
      {
        title: "Maurita Topics",
        url: "/student/maurita-topics",
        icon: Contact,
      }
    ,
      {
        title: "Grammar",
        url: "/student/grammar",
        icon: Activity,
      },
      {
        title: "Profile & Settings",
        url: "/student/profile-settings",
        icon: FileText,
      }
    ],
  }

];


