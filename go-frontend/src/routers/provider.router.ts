import { createBrowserRouter, redirect } from "react-router-dom";
import SignIn from "../layouts/SignInLayout/SignIn";
import SignUp from "../layouts/SignUpLayout/SignUp";
import ResetPassword from "../layouts/ResetPasswordLayout/ResetPassword";
import DashboardLayout from "../layouts/DashboardLayout/DashboardLayout";
import UserDashboardLayout from "../layouts/DashboardLayout/UserDashboardLayout";

export const ProviderRoutePaths = {
  Root: "/", // added root
  Index: "/dashboard",
  SignIn: "/login",
  SignUp: "/register",
  Provider: "/provider",
  User: "/user",
  ResetPassword: "/reset-password",
  ErrorPage: "*",

  Dashboard: {
    Index: "/dashboard",
    Overview: "/dashboard/overview",

    Properties(propertyId?: string) {
      return {
        Index: "/dashboard/properties",
        Create: `/dashboard/properties/create`,
        Edit: `/dashboard/properties/${propertyId}/edit`,
      };
    },
  },
};

export const ProviderRouter = createBrowserRouter([
  {
    path: ProviderRoutePaths.Root, // handle localhost/
    loader() {
      return redirect(ProviderRoutePaths.SignIn);
    },
  },
  {
    path: ProviderRoutePaths.SignIn,
    Component: SignIn,
  },
  {
    path: ProviderRoutePaths.SignUp,
    Component: SignUp,
  },
  {
    path: ProviderRoutePaths.ResetPassword,
    Component: ResetPassword,
  },
  {
    path: ProviderRoutePaths.Provider,
    Component: DashboardLayout,
  },
  {
    path: ProviderRoutePaths.User,
    Component: UserDashboardLayout,
  },
  {
    path: ProviderRoutePaths.Dashboard.Index,
    Component: DashboardLayout,
    children: [
      {
        path: ProviderRoutePaths.Dashboard.Index,
        Component: DashboardLayout,
      },
      {
        path: "",
        async loader() {
          return redirect(ProviderRoutePaths.Dashboard.Overview);
        },
      },
      {
        path: ProviderRoutePaths.Dashboard.Overview,
        // Component: OverviewTemplate,
      },
    ],
  },
]);
