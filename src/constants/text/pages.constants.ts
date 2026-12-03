export const PAGE_TEXTS = {
  // User Management Page
  USER_MANAGEMENT: {
    TITLE: "User Management",
    DESCRIPTION: "Manage users and their permissions efficiently",
  },

  // Not Found Page
  NOT_FOUND: {
    TITLE: "Oops! Page Not Found",
    DESCRIPTION: "The page you're looking for doesn't exist or has been moved. Let's get you back on track!",
    GO_TO_DASHBOARD: "Go to Dashboard",
    GO_BACK: "Go Back",
    SUPPORT_TEXT: "If you believe this is an error, please contact support.",
  },

  // Development Login Page
  DEV_LOGIN: {
    TITLE: "Development Login",
    USE_ENV_CREDENTIALS: "Use .env Credentials",
    DEV_MODE_ENABLED: "Development mode is enabled.",
    EMAIL_LABEL: "Email:",
    PASSWORD_LABEL: "Password:",
    DEFAULT_EMAIL: "admin@test.com",
    DEFAULT_PASSWORD: "admin123",
  },

  // Dashboard Pages
  ADMIN_DASHBOARD: {
    TITLE: "Admin Dashboard",
    DESCRIPTION: "Overview of system administration",
  },

  EXECUTOR_DASHBOARD: {
    TITLE: "Executor Dashboard", 
    DESCRIPTION: "Manage your tasks and documents",
  },

  EXECUTOR_APPROVER_DASHBOARD: {
    TITLE: "Executor Approver Dashboard",
    DESCRIPTION: "Review and approve executor submissions",
  },
} as const
