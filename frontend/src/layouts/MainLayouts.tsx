import { Outlet } from "react-router-dom";
import Sidebar from "../shared/components/Sidebar";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#f0f2f5]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-5">
        <div className="min-h-[calc(100vh-40px)] border border-slate-200 bg-white p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;