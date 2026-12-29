import { useState } from "react";
import "./Sidebar.css";
import {
  LayoutDashboard,
  ClipboardCheck,
  BookOpen,
  ChartNoAxesCombined,
  Bot,
  Settings,
  X,
} from "lucide-react";

function Sidebar({ isOpen, onClose }) {
  const [activeItem, setActiveItem] = useState("Dashboard");

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Daily Check-in", icon: ClipboardCheck },
    { label: "Journal", icon: BookOpen },
    { label: "Insights", icon: ChartNoAxesCombined },
    { label: "AI Companion", icon: Bot },
    { label: "Settings", icon: Settings },
  ];

  return (
    <aside className={isOpen ? "sidebar open" : "sidebar"}>
      <div className="sidebar-header">
        <h2 className="sidebar-logo">Mellow</h2>
        <button
          className="close-button"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X size={24} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul className="sidebar-list">
          {navItems.map((navItem) => {
            const Icon = navItem.icon;

            return (
              <li key={navItem.label}>
                <button
                  className={
                    activeItem === navItem.label
                      ? "sidebar-item active"
                      : "sidebar-item"
                  }
                  onClick={() => {
                    setActiveItem(navItem.label);
                    onClose();
                  }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                  {navItem.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
