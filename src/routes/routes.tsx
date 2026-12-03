import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { PAGE_ROUTES } from "@/constants";
import Layout from "@/components/layout/Layout";
import { PageLoader, ContentLoader } from "@/components/common";
import { getDashboardRouteForRole } from "@/helper";
import { useAppSelector } from "@/redux/hooks";

// Import core components that are needed immediately
import NotFound from "@/pages/common/not-found";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

// Optimized lazy loading with better chunk names and preloading
const Login = lazy(() =>
  import(/* webpackChunkName: "auth-login" */ "@/pages/auth/login/login")
);
const DevLogin = lazy(() =>
  import(/* webpackChunkName: "auth-dev-login" */ "@/pages/auth/dev-login/dev-login")
);

const SendOtp = lazy(() =>
  import(/* webpackChunkName: "auth-send-otp" */ "@/pages/auth/forget-password/send-otp/send-otp")
);

const VerifyOtp = lazy(() =>
  import(/* webpackChunkName: "auth-verify-otp" */ "@/pages/auth/forget-password/verify-otp/verify-otp")
);

const SetNewPassword = lazy(() =>
  import(/* webpackChunkName: "auth-set-password" */ "@/pages/auth/forget-password/set-new-password/set-new-password")
);

// Admin pages with role-based chunking
const AdminDashboard = lazy(() =>
  import(/* webpackChunkName: "admin-dashboard" */ "@/pages/admin/admin-dashboard/admin-dashboard")
);
const UserManagement = lazy(() =>
  import(/* webpackChunkName: "admin-dashboard" */ "@/pages/admin/user-management/user-management")
);

// Executor pages with role-based chunking
const ExecutorDashboard = lazy(() =>
  import(/* webpackChunkName: "executor-dashboard" */ "@/pages/executor/executor-dashboard/executor-dashboard")
);
const AllDocuments = lazy(() =>
  import(/* webpackChunkName: "all-documents" */ "@/pages/executor/documents/all-documents/all-documents")
);
const UploadDocuments = lazy(() =>
  import(/* webpackChunkName: "upload-documents" */ "@/pages/executor/documents/upload-documents/upload-documents")
);
const AiGeneratedReport = lazy(() =>
  import(/* webpackChunkName: "upload-documents" */ "@/pages/executor/reports/ai-generated-report/ai-generated-report")
);
const GenerateReport = lazy(() =>
  import(/* webpackChunkName: "upload-documents" */ "@/pages/executor/reports/generate-report/generate-report")
);
const MergeReport = lazy(() =>
  import(/* webpackChunkName: "upload-documents" */ "@/pages/executor/reports/merge-report/merge-report")
);
const Gis = lazy(() =>
  import(/* webpackChunkName: "upload-documents" */ "@/pages/executor/gis/gis")
);

// Profile pages - shared across roles
const Profile = lazy(() =>
  import(/* webpackChunkName: "profile" */ "@/pages/common/profile/profile")
);

const EditProfile = lazy(() =>
  import(/* webpackChunkName: "profile" */ "@/pages/common/edit-profile/edit-profile")
);

// Executor Approver pages with role-based chunking
const ExecutorApproverDashboard = lazy(() =>
  import(/* webpackChunkName: "executor-approver-dashboard" */ "@/pages/executor-approver/executor-approver-dashboard/executor-approver-dashboard")
);

// Loading components are now imported from common folder

// Helper function to create public routes with optimized loading
const createPublicRoute = (Component: React.ComponentType) => (
  <PublicRoute>
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  </PublicRoute>
);

// Helper function to create private routes with optimized loading
const createProtectedRoute = (Component: React.ComponentType) => (
  <ProtectedRoute>
    <Layout>
      <Suspense fallback={<ContentLoader />}>
        <Component />
      </Suspense>
    </Layout>
  </ProtectedRoute>
);

// Common routes shared across multiple roles
const createCommonRoutes = () => [
  <Route
    key="not-found"
    path={PAGE_ROUTES.COMMON.NOT_FOUND}
    element={createProtectedRoute(NotFound)}
  />,

];

// Admin specific routes
const createAdminRoutes = () => [
  <Route
    key="admin-dashboard"
    path={PAGE_ROUTES.ADMIN.DASHBOARD}
    element={createProtectedRoute(AdminDashboard)}
  />,
  <Route
    key="user-management"
    path={PAGE_ROUTES.ADMIN.USER_MANAGEMENT}
    element={createProtectedRoute(UserManagement)}
  />,
  <Route
    key="admin-profile"
    path={PAGE_ROUTES.ADMIN.PROFILE}
    element={createProtectedRoute(Profile)}
  />,
  <Route
    key="admin-profile-edit"
    path={PAGE_ROUTES.ADMIN.EDIT_PROFILE}
    element={createProtectedRoute(EditProfile)}
  />,
  ...createCommonRoutes(),
];

// Executor specific routes
const createExecutorRoutes = () => [
  <Route
    key="executor-dashboard"
    path={PAGE_ROUTES.EXECUTOR.DASHBOARD}
    element={createProtectedRoute(ExecutorDashboard)}
  />,
  <Route
    key="all-documents"
    path={PAGE_ROUTES.EXECUTOR.DOCUMENTS.ALL}
    element={createProtectedRoute(AllDocuments)}
  />,
  <Route
    key="upload-documents"
    path={PAGE_ROUTES.EXECUTOR.DOCUMENTS.UPLOAD}
    element={createProtectedRoute(UploadDocuments)}
  />,
  <Route
    key="ai-generated-report"
    path={PAGE_ROUTES.EXECUTOR.REPORTS.AI_GENERATED}
    element={createProtectedRoute(AiGeneratedReport)}
  />,
  <Route
    key="merge-report"
    path={PAGE_ROUTES.EXECUTOR.REPORTS.MERGE}
    element={createProtectedRoute(MergeReport)}
  />,
  <Route
    key="generated-report"
    path={PAGE_ROUTES.EXECUTOR.REPORTS.GENERATE}
    element={createProtectedRoute(GenerateReport)}
  />,
  <Route
    key="gis"
    path={PAGE_ROUTES.EXECUTOR.GIS}
    element={createProtectedRoute(Gis)}
  />,
  <Route
    key="executor-profile"
    path={PAGE_ROUTES.EXECUTOR.PROFILE}
    element={createProtectedRoute(Profile)}
  />,
  <Route
    key="executor-profile-edit"
    path={PAGE_ROUTES.EXECUTOR.EDIT_PROFILE}
    element={createProtectedRoute(EditProfile)}
  />,
  // Common routes shared across all roles
  ...createCommonRoutes(),
];

// Executor approver specific routes
const createExecutouApproverRoutes = () => [
  <Route
    key="executor-approver-dashboard"
    path={PAGE_ROUTES.EXECUTOR_APPROVER.DASHBOARD}
    element={createProtectedRoute(ExecutorApproverDashboard)}
  />,
  <Route
    key="executor-approver-profile"
    path={PAGE_ROUTES.EXECUTOR_APPROVER.PROFILE}
    element={createProtectedRoute(Profile)}
  />,
  <Route
    key="executor-approver-profile-edit"
    path={PAGE_ROUTES.EXECUTOR_APPROVER.EDIT_PROFILE}
    element={createProtectedRoute(EditProfile)}
  />,
  // Common routes shared across all roles
  ...createCommonRoutes(),
];

const AppRoutes = () => {
  const { user, isAuthenticated, isInitialized, isInitializing } = useAppSelector((state) => state.auth);
  const role = user?.role?.toLowerCase() || "";
  const dashboardRoute = getDashboardRouteForRole(role);
  const bypassAuth = import.meta.env.VITE_BYPASS_AUTH === 'true';

  // Show loading while initializing auth state
  if (!isInitialized || isInitializing) {
    return <PageLoader />;
  }

  return (
    <Routes>
      {/* Development route: direct access to admin dashboard */}
      {bypassAuth && (
        <Route
          path="/dev-admin"
          element={
            <Layout>
              <AdminDashboard />
            </Layout>
          }
        />
      )}

      {/* Root route: redirect to dashboard or login */}
      <Route
        path="/"
        element={
          isAuthenticated && user && role ? (
            <Navigate to={dashboardRoute} replace />
          ) : bypassAuth ? (
            <Navigate to="/dev-admin" replace />
          ) : (
            <Navigate to={PAGE_ROUTES.AUTH.LOGIN} replace />
          )
        }
      />
      {/* Public & Auth Routes */}
      <Route
        path={PAGE_ROUTES.AUTH.LOGIN}
        element={bypassAuth ? createPublicRoute(DevLogin) : createPublicRoute(Login)}
      />
      <Route
        path={PAGE_ROUTES.AUTH.SEND_OTP}
        element={createPublicRoute(SendOtp)}
      />
      <Route
        path={PAGE_ROUTES.AUTH.VERIFY_OTP}
        element={createPublicRoute(VerifyOtp)}
      />
      <Route
        path={PAGE_ROUTES.AUTH.SET_NEW_PASSWORD}
        element={createPublicRoute(SetNewPassword)}
      />
      {/* Role-based Protected Routes */}
      {role === "admin" && isAuthenticated ? (
        createAdminRoutes()
      ) : role === "executor" && isAuthenticated ? (
        createExecutorRoutes()
      ) : role === "executor-approver" && isAuthenticated ? (
        createExecutouApproverRoutes()
      ) : (
        <Route
          path={PAGE_ROUTES.COMMON.NOT_FOUND}
          element={<Navigate to={PAGE_ROUTES.AUTH.LOGIN} replace />}
        />
      )}
    </Routes>
  );
};

export default AppRoutes;
