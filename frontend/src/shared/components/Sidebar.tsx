import { useAtom } from "jotai";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { sidebarCollapsedAtom } from "../atoms/sidebar.atom";
import { sidebarMenu } from "./Sidebar.data";
import SidebarItem from "./SidebarItem";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useAtom(sidebarCollapsedAtom);

  return (
    <aside
      className={`
        relative flex h-screen flex-col
        border-r border-[var(--border-color)]
        bg-[var(--sidebar-bg)]
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-[72px]" : "w-60"}
      `}
    >
      {/* Logo */}
      <div
        className={`
          flex items-center border-b border-[var(--border-color)]
          px-5 py-5
          ${collapsed ? "justify-center" : "justify-between"}
        `}
      >
        {!collapsed && (
          <div>
            <h1 className="font-mono text-[13px] font-semibold uppercase tracking-widest text-white">
              School ERP
            </h1>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
              Management System
            </p>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="
            flex h-8 w-8 items-center justify-center
            border border-[var(--border-color)]
            bg-white/5 text-[var(--text-secondary)]
            transition-all duration-200
            hover:bg-white/10 hover:text-white
          "
        >
          {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>

      {/* Nav sections */}
      <nav className="flex flex-1 flex-col py-3">
        {!collapsed && (
          <p className="px-5 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Main
          </p>
        )}
        {sidebarMenu.map((item) => (
          <SidebarItem key={item.label} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-[var(--border-color)] px-4 py-4">
        {collapsed ? (
          <div className="flex justify-center">
            <div className="flex h-7 w-7 items-center justify-center bg-blue-900 font-mono text-[10px] font-semibold text-blue-300">
              A
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center bg-blue-900 font-mono text-[10px] font-semibold text-blue-300">
              A
            </div>
            <div>
              <p className="font-mono text-[11px] text-[var(--text-secondary)]">admin</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;