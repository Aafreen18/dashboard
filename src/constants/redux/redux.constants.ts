export const REDUX_CONSTANTS = {
  // Slice Names
  SLICE_NAMES: {
    AUTH: 'auth',
    ADMIN: 'admin',
    EXECUTOR: 'executor',
    TABLE: 'table',
  },

  // Action Type Prefixes
  ACTION_TYPES: {
    AUTH: {
      LOGIN_USER: 'auth/loginUser',
      LOGOUT_USER: 'auth/logoutUser',
      FORGOT_PASSWORD: 'auth/forgotPassword',
      VERIFY_OTP: 'auth/verifyOtp',
      SET_NEW_PASSWORD: 'auth/setNewPassword',
      VALIDATE_TOKEN: 'auth/validateToken',
      REFRESH_TOKEN: 'auth/refreshToken',
      INITIALIZE_AUTH: 'auth/initializeAuth',
    },
    ADMIN: {
      GET_DASHBOARD_DATA: 'admin/getDashboardData',
      GET_APPROVERS: 'admin/getApprovers',
      GET_EXECUTORS: 'admin/getExecutors',
      CREATE_USER: 'admin/createUser',
      UPDATE_USER: 'admin/updateUser',
      DELETE_USER: 'admin/deleteUser',
    },
    EXECUTOR: {
      GET_DASHBOARD_DATA: 'executor/getDashboardData',
      GET_DOCUMENTS: 'executor/getDocuments',
      UPLOAD_DOCUMENT: 'executor/uploadDocument',
      DELETE_DOCUMENT: 'executor/deleteDocument',
      GENERATE_AI_REPORT: 'executor/generateAIReport',
      GET_REPORTS: 'executor/getReports',
      MERGE_REPORTS: 'executor/mergeReports',
      GET_GIS_DATA: 'executor/getGISData',
    },
    TABLE: {
      FETCH_DATA: 'table/fetchData',
      CREATE_ITEM: 'table/createItem',
      UPDATE_ITEM: 'table/updateItem',
      DELETE_ITEM: 'table/deleteItem',
      BULK_DELETE_ITEMS: 'table/bulkDeleteItems',
    },
  },

  // Error Messages (Redux-specific)
  ERRORS: {
    // Generic Redux errors
    FETCH_FAILED: 'Failed to fetch data',
    CREATE_FAILED: 'Failed to create item',
    UPDATE_FAILED: 'Failed to update item',
    DELETE_FAILED: 'Failed to delete item',
    BULK_DELETE_FAILED: 'Failed to delete items',
    
    // Admin-specific errors
    ADMIN: {
      DASHBOARD_FETCH_FAILED: 'Failed to fetch dashboard data',
      APPROVERS_FETCH_FAILED: 'Failed to fetch approvers',
      EXECUTORS_FETCH_FAILED: 'Failed to fetch executors',
      USER_CREATE_FAILED: 'Failed to create user',
      USER_UPDATE_FAILED: 'Failed to update user',
      USER_DELETE_FAILED: 'Failed to delete user',
    },
    
    // Executor-specific errors
    EXECUTOR: {
      DASHBOARD_FETCH_FAILED: 'Failed to fetch dashboard data',
      DOCUMENTS_FETCH_FAILED: 'Failed to fetch documents',
      DOCUMENT_UPLOAD_FAILED: 'Failed to upload document',
      DOCUMENT_DELETE_FAILED: 'Failed to delete document',
      AI_REPORT_GENERATION_FAILED: 'Failed to generate AI report',
      REPORTS_FETCH_FAILED: 'Failed to fetch reports',
      REPORTS_MERGE_FAILED: 'Failed to merge reports',
      GIS_DATA_FETCH_FAILED: 'Failed to fetch GIS data',
    },
    
    // Table-specific errors
    TABLE: {
      DATA_FETCH_FAILED: 'Failed to fetch table data',
      ITEM_CREATE_FAILED: 'Failed to create item',
      ITEM_UPDATE_FAILED: 'Failed to update item',
      ITEM_DELETE_FAILED: 'Failed to delete item',
      BULK_DELETE_FAILED: 'Failed to delete items',
    },
  },

  // Loading States
  LOADING_STATES: {
    IDLE: 'idle',
    PENDING: 'pending',
    FULFILLED: 'fulfilled',
    REJECTED: 'rejected',
  },

  // Cache Settings
  CACHE: {
    DEFAULT_EXPIRY: 5 * 60 * 1000, // 5 minutes
    TABLE_CACHE_EXPIRY: 5 * 60 * 1000, // 5 minutes
  },

  // Default Values
  DEFAULTS: {
    PAGE_SIZE: 10,
    CURRENT_PAGE: 1,
    UPLOAD_PROGRESS: 0,
    EMPTY_STRING: '',
    EMPTY_ARRAY: [],
    EMPTY_OBJECT: {},
  },

  // Operation States
  OPERATION_STATES: {
    CREATING: 'creating',
    UPDATING: 'updating',
    DELETING: 'deleting',
    UPLOADING: 'uploading',
  },
} as const
