import { ChevronDown } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState } from "react";

import type { SidebarItemType } from "./sidebar.types";

interface Props {
  item: SidebarItemType;
  collapsed: boolean;
}

const SidebarItem = ({ item, collapsed }: Props) => {
  const [open, setOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className="
            group flex w-full items-center justify-between
            border-l-2 border-transparent
            px-5 py-2.5
            text-[13px] font-normal text-[var(--text-secondary)]
            transition-all duration-150
            hover:border-[#2a3a5c] hover:bg-[var(--sidebar-hover)] hover:text-slate-300
          "
        >
          <div className="flex items-center gap-2.5">
            {item.icon && <item.icon size={16} strokeWidth={1.5} />}
            {!collapsed && <span>{item.label}</span>}
          </div>
          {!collapsed && (
            <ChevronDown
              size={14}
              strokeWidth={1.5}
              className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          )}
        </button>

        <div
          className={`
            overflow-hidden transition-all duration-200
            ${open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          <div className="flex flex-col border-l border-[var(--border-color)] ml-5">
            {item.children?.map((child) => (
              <SidebarItem key={child.label} item={child} collapsed={collapsed} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <NavLink
      to={item.path || "#"}
      className={({ isActive }) =>
        `
        group flex items-center gap-2.5
        border-l-2 px-5 py-2.5
        text-[13px] font-normal
        transition-all duration-150
        ${
          isActive
            ? "border-[var(--brand-primary)] bg-[var(--sidebar-active-bg)] text-[var(--text-primary)]"
            : "border-transparent text-[var(--text-secondary)] hover:border-[#2a3a5c] hover:bg-[var(--sidebar-hover)] hover:text-slate-300"
        }
      `
      }
    >
      {item.icon && <item.icon size={16} strokeWidth={1.5} />}
      {!collapsed && <span className="tracking-wide">{item.label}</span>}
    </NavLink>
  );
};

export default SidebarItem;