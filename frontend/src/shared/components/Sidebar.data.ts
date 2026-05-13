import {
  LayoutDashboard,
  GraduationCap,
  Users,
  UserPlus,
  Eye,
} from "lucide-react";

import { SidebarItemType } from "./sidebar.types";

export const sidebarMenu: SidebarItemType[] = [
  {
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  
  {
    label: "Student",
    icon: Users,
    children: [
      {
        label: "All Student",
        path: "/student/all-student",
        icon: UserPlus,
      },
      {
        label: "Make Admission",
        path: "/student/make-admission",
        icon: UserPlus,
      },
      {
        label: "View Admission",
        path: "/student/view-admission",
        icon: Eye,
      },
    ],
  },
  {
    label: "Teacher",
    path: "/teacher",
    icon: GraduationCap,
  },
];