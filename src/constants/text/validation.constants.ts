export const VALIDATION_MESSAGES = {
  // Email validation
  EMAIL: {
    REQUIRED: "Email is required",
    INVALID: "Please enter a valid email address",
  },

  // Password validation
  PASSWORD: {
    REQUIRED: "Password is required",
    MIN_LENGTH: "Password must be at least 8 characters",
    PATTERN: "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character",
    CONFIRM_REQUIRED: "Please confirm your password",
    MISMATCH: "Passwords don't match",
  },

  // OTP validation
  OTP: {
    REQUIRED: "OTP is required",
    LENGTH: "OTP must be 6 digits",
    NUMBERS_ONLY: "OTP must contain only numbers",
  },

  // Reset token validation
  RESET_TOKEN: {
    REQUIRED: "Reset token is required",
  },
} as const
