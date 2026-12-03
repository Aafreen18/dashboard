export const PAGE_ROUTES = {
  // Public routes
  AUTH: {
    LOGIN: "/auth/login",
    SEND_OTP: "/auth/forget-password/send-otp",
    VERIFY_OTP: "/auth/forget-password/verify-otp",
    SET_NEW_PASSWORD: "/auth/forget-password/set-new-password",
  },

  // Protected routes
  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    USER_MANAGEMENT: "/admin/user-management",
    ALL_DOCUMENTS: "/admin/all-documents",
    REPORTS: {
      BASE: "/admin/reports",
      AI_GENERATED: "/admin/reports/ai-generated-report",
      AD_HOC_REPORT: "/admin/reports/ad-hoc-report",
    },
    PROFILE: "/admin/profile",
    EDIT_PROFILE: "/admin/profile/edit",
  },

  // Executor routes
  EXECUTOR: {
    DASHBOARD: "/executor/dashboard",
    DOCUMENTS: {
      BASE: "/executor/documents",
      ALL: "/executor/documents/all",
      UPLOAD: "/executor/documents/upload",
    },
    REPORTS: {
      BASE: "/executor/reports",
      AI_GENERATED: "/executor/report/aigenerated-report",
      MERGE: "/executor/report/merge-report",
      GENERATE: "/executor/report/generate-report",
    },
    GIS: "/executor/gis",
    PROFILE: "/executor/profile",
    EDIT_PROFILE: "/executor/profile/edit",
  },

  // ExecutorApprover routes
  EXECUTOR_APPROVER: {
    DASHBOARD: "/executor-approver/dashboard",
    APPROVER: "/executor-approver/approver",
    EXECUTOR: "/executor-approver/executor",
    PROFILE: "/executor-approver/profile",
    EDIT_PROFILE: "/executor-approver/profile/edit",
  },

  // Common routes
  COMMON: {
    NOT_FOUND: "*",
  },
} as const;
