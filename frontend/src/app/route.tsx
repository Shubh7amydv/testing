// import { createBrowserRouter } from "react-router-dom";

// import MainLayout from "../layouts/MainLayouts";
// import DashboardPage from "../features/dashboard/dashboard";
// import ViewAllStudents from "../features/student/pages/ViewAllStudent";


// export const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <MainLayout />,
//     children: [
//       {
//         index: true,
//         element: <DashboardPage />,
//       },
      
//     ],
//   },
//    {
//     path: "/student/all-student",
//     element: <MainLayout />,
//     children: [
//       {
//         index: true,
//         element: <ViewAllStudents/>,
//       },
      
//     ],
//   },
// ]);



import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayouts";
import DashboardPage from "../features/dashboard/dashboard";
import ViewAllStudents from "../features/student/pages/ViewAllStudent";
import MakeAdmissionPage from "../features/student/pages/MakeAdmissionPage"; // Add this import

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "student/all-student", // Simplified path structure
        element: <ViewAllStudents />,
      },
      {
        path: "student/make-admission", // Add this route
        element: <MakeAdmissionPage />,
      },
    ],
  },
]);