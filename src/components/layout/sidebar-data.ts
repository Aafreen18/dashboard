import { PAGE_ROUTES } from "@/constants";
import {
  LayoutDashboard,
  FileText,
  File,
  Upload,
  BarChart2,
  Map,
  User,
  ShieldUser,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type IMenuItem = {
  title: string;
  path?: string;
  icon?: LucideIcon;
  submenu?: IMenuItem[];
};

export const executorMenuItems: IMenuItem[] = [
  {
    title: "Dashboard",
    path: PAGE_ROUTES.EXECUTOR.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    title: "Documents",
    icon: FileText,
    submenu: [
      {
        title: "All Documents",
        path: PAGE_ROUTES.EXECUTOR.DOCUMENTS.ALL,
        icon: File,
      },
      {
        title: "Upload Document",
        path: PAGE_ROUTES.EXECUTOR.DOCUMENTS.UPLOAD,
        icon: Upload,
      },
    ],
  },
  {
    title: "Reports",
    path: PAGE_ROUTES.EXECUTOR.REPORTS.BASE,
    icon: BarChart2,
    submenu: [
      {
        title: "AI Generated Report",
        path: PAGE_ROUTES.EXECUTOR.REPORTS.AI_GENERATED,
        icon: FileText,
      },
      {
        title: "Merge Report",
        path: PAGE_ROUTES.EXECUTOR.REPORTS.MERGE,
        icon: FileText,
      },
      {
        title: "Generate Report",
        path: PAGE_ROUTES.EXECUTOR.REPORTS.GENERATE,
        icon: FileText,
      },
    ],
  },
  {
    title: "GIS",
    path: PAGE_ROUTES.EXECUTOR.GIS,
    icon: Map,
  },
  {
    title: "Profile",
    path: PAGE_ROUTES.EXECUTOR.PROFILE,
    icon: User,
  },
];

export const adminMenuItems: IMenuItem[] = [
  {
    title: "Dashboard",
    path: PAGE_ROUTES.ADMIN.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    title: "User Management",
    path: PAGE_ROUTES.ADMIN.USER_MANAGEMENT,
    icon: ShieldUser,
  },
  {
    title: "All Documents",
    path: PAGE_ROUTES.ADMIN.ALL_DOCUMENTS,
    icon: FileText,
  },
  {
    title: "Reports",
    path: PAGE_ROUTES.ADMIN.REPORTS.AI_GENERATED,
    icon: BarChart2,
    submenu: [
      {
        title: "AI Generated Report",
        path: PAGE_ROUTES.ADMIN.REPORTS.AI_GENERATED,
        icon: FileText,
      },
      {
        title: "Ad Hoc Report",
        path: PAGE_ROUTES.ADMIN.REPORTS.AD_HOC_REPORT,
        icon: FileText,
      },
    ],
  },
  {
    title: "Profile",
    path: PAGE_ROUTES.ADMIN.PROFILE,
    icon: User,
  },
];

export const executorApproverMenuItems: IMenuItem[] = [
  {
    title: "Dashboard",
    path: PAGE_ROUTES.EXECUTOR_APPROVER.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    title: "Approver",
    path: PAGE_ROUTES.EXECUTOR_APPROVER.APPROVER,
    icon: ShieldUser,
  },
  {
    title: "Executor",
    path: PAGE_ROUTES.EXECUTOR_APPROVER.EXECUTOR,
    icon: Users,
  },
  {
    title: "Profile",
    path: PAGE_ROUTES.EXECUTOR_APPROVER.PROFILE,
    icon: User,
  },
];
