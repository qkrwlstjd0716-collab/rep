import { useState } from "react";
import { NavLink } from "react-router-dom";
import Icon from "./Icons.jsx";
import { MENU } from "../menu.js";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "sidebar--collapsed" : ""}`}>
      <div className="sidebar__brand">
        <div className="sidebar__brand-name">I-SENS</div>
        {!collapsed && (
          <>
            <div className="sidebar__brand-title">송도공장</div>
            <div className="sidebar__brand-sub">생산관리 시스템</div>
          </>
        )}
      </div>

      <nav className="sidebar__nav">
        {MENU.map((group) => (
          <div className="sidebar__group" key={group.group}>
            {!collapsed && <div className="sidebar__group-label">{group.group}</div>}
            {group.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `sidebar__item ${isActive ? "sidebar__item--active" : ""}`
                }
                title={item.label}
              >
                <Icon name={item.icon} size={18} />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar__footer">
        <button className="sidebar__collapse" onClick={() => setCollapsed((c) => !c)}>
          <Icon name="chevronLeft" size={16} className={collapsed ? "rotate-180" : ""} />
          {!collapsed && <span>접기</span>}
        </button>
        <button className="sidebar__login">
          <span>{collapsed ? "→" : "로그인"}</span>
        </button>
      </div>
    </aside>
  );
}
