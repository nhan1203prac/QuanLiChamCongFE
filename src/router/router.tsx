import { createBrowserRouter, Navigate } from "react-router-dom";
import React, { Suspense, lazy } from "react";
import Loading from "../components/Loading";
import PaginationDemo from "../components/Pagination/PaginationDemo";

// Lazy load components
const AuthPage = lazy(() => import("../page/Auth"));
const LoginComponent = lazy(() => import("../page/Auth/components/login"));
const HomePage = lazy(() => import("../page/Home"));
const LandingPage = lazy(() => import("../page/Landing"));
const AdminPage = lazy(() => import("../page/QLHT"));
const CategoryManagement = lazy(() => import("../page/QLHT/QLDM"));
const IssuerAgency = lazy(() => import("../page/QLHT/QLDM/CQBH"));
const Signer = lazy(() => import("../page/QLHT/QLDM/NGUOIKY"));
const Title = lazy(() => import("../page/QLHT/QLDM/CHUCDANH"));
const Location = lazy(() => import("../page/QLHT/QLDM/DIABAN"));
const Industry = lazy(() => import("../page/QLHT/QLDM/NGANH"));
const EmployeeContent = lazy(() => import("../page/QLHT/QLTTTK"));
const AccountContent = lazy(() => import("../page/QLHT/QLTK"));
const ArticleContent = lazy(() => import("../page/QLHT/QLBV/Table"));
const CreateArticleFormPage = lazy(
  () => import("../page/QLHT/QLBV/Create/CreateArticle")
);
const EditArticle = lazy(() => import("../page/QLHT/QLBV/Edit/EditArticle"));
const ViewArticle = lazy(() => import("../page/QLHT/QLBV/View/ViewArticle"));
const QLCCPage = lazy(() => import("../page/QLCC"));
const AttendancePage = lazy(() => import("../page/QLCC/AttendancePage"));
const SettingPage = lazy(() => import("../page/Setting/SettingPage"));
const Dashboard = lazy(() => import("../page/Dashboard"));
const QLCNPage = lazy(() => import("../page/QLHT/QLCN"));

// Profile Page
const ProfilePage = lazy(() => import("../page/Profile"));
const ProfileDetails = lazy(() => import("../page/Profile/ProfileDetails"));
const PasswordChange = lazy(() => import("../page/Profile/PasswordChange"));
const ModuleSwitch = lazy(() => import("../page/Profile/KYC"));

const withSuspense = (Component: React.ComponentType) => (
  <Suspense fallback={<Loading />}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  {
    element: withSuspense(AuthPage),
    path: "/auth",
    children: [
      {
        path: "login",
        element: withSuspense(LoginComponent),
      },
    ],
  },
  {
    element: withSuspense(HomePage),
    path: "/home",
  },
  {
    element: withSuspense(LandingPage),
    path: "/",
  },
  // Profile Route
  {
    element: withSuspense(ProfilePage),
    path: "/profile",
    children: [
      {
        index: true,
        element: <Navigate to="details" replace />,
      },
      {
        path: "details",
        element: withSuspense(ProfileDetails),
      },
      {
        element: withSuspense(PasswordChange),
        path: "change-password",
      },
      {
        element: withSuspense(ModuleSwitch),
        path: "KYC",
      },
    ],
  },
  {
    element: withSuspense(AdminPage),
    path: "/admin",
    children: [
      {
        index: true,
        element: withSuspense(Dashboard),
      },
      {
        element: withSuspense(CategoryManagement),
        path: "category-management",
        children: [
          {
            index: true,
            element: withSuspense(IssuerAgency),
            // hoặc CategoryLanding nếu bạn tách riêng
          },
          // {  
          //   path: "issuer-agency",
          //   element: withSuspense(IssuerAgency),
          // },
          {
            path: "signer",
            element: withSuspense(Signer),
          },
          {
            path: "title",
            element: withSuspense(Title),
          },
          {
            path: "location",
            element: withSuspense(Location),
          },
          {
            path: "industry",
            element: withSuspense(Industry),
          },
        ],
      },

      {
        element: withSuspense(EmployeeContent),
        path: "employee-infor",
      },
      {
        element: withSuspense(ArticleContent),
        path: "article-management",
      },
      {
        element: withSuspense(CreateArticleFormPage),
        path: "create-article",
      },
      {
        element: withSuspense(ViewArticle),
        path: "view-article/:id",
      },
      {
        element: withSuspense(EditArticle),
        path: "edit-article/:id",
      },
      {
        element: withSuspense(AccountContent),
        path: "account-management",
      },
      {
        element: withSuspense(QLCCPage),
        path: "qlcc",
      },
      {
        element: withSuspense(AttendancePage),
        path: "attendance",
      },
      {
        element: withSuspense(lazy(() => import("../page/Events"))),
        path: "events",
      },
      {
        element: withSuspense(SettingPage),
        path: "setting",
      },
      {
        element: withSuspense(PaginationDemo),
        path: "pagination-demo",
      },
      {
        element: withSuspense(QLCNPage),
        path: "qlcn",
      },
    ],
  },
]);

export default router;
