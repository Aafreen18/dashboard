import { PAGE_ROUTES } from "@/constants";

export function getDashboardRouteForRole(role: string) {
  switch (role) {
    case "admin":
      return PAGE_ROUTES.ADMIN.DASHBOARD;
    case "executor":
      return PAGE_ROUTES.EXECUTOR.DASHBOARD;
    case "executor-approver":
      return PAGE_ROUTES.EXECUTOR_APPROVER.DASHBOARD;
    default:
      return PAGE_ROUTES.COMMON.NOT_FOUND;
  }
}

export function generateBreadcrumbs(pathname: string) {
  const pathSegments = pathname.split("/").filter(Boolean); // remove empty segments

  // Map segments to breadcrumb objects
  const breadcrumbs = pathSegments.map((segment, index) => {
    // Create href by joining all previous segments + current
    const href = "/" + pathSegments.slice(0, index + 1).join("/");

    // Format label: capitalize and replace dashes with spaces
    const label = segment
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

    return { label, href };
  });

  return breadcrumbs;
}
