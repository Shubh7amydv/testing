import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayouts";
import DashboardPage from "../features/dashboard/dashboard";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      
    ],
  },
]);