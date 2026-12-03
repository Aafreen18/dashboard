// Base API URL from environment variables
const API_BASE_URL = import.meta.env.VITE_API_URL;

export const API_ROUTES = {
  // Public api routes
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    SEND_OTP: `${API_BASE_URL}/auth/forget-password/sendotp/`,
    VERIFY_OTP: `${API_BASE_URL}/auth/forget-password/verify-otp/`,
    SET_NEW_PASSWORD: `${API_BASE_URL}/auth/forget-password/reset-password/`,
  },

  // Admin api routes
  ADMIN: {
    DASHBOARD: `${API_BASE_URL}/admin`,
  },

  // Executor api routes
  EXECUTOR: {
    DASHBOARD: `${API_BASE_URL}/executor`,
  },

  // ExecutorApprover api routes
  EXECUTOR_APPROVER: {
    DASHBOARD: `${API_BASE_URL}/executor-approver`,
  },

  // Common api routes
  COMMON: {
    PROFILE: `${API_BASE_URL}/profile`,
    EDIT_PROFILE: `${API_BASE_URL}/profile/edit`,
  },
} as const;

// Export the base URL for use in other parts of the application
export { API_BASE_URL };
