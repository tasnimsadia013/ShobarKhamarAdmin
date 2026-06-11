import { useState, useRef, useEffect } from "react";
import { Bell, Clock, Grid3X3 } from "lucide-react";

interface TopNavProps {
  onHomeClick?: () => void;
  onVetDashClick?: () => void;
  title?: string;
}

const appMenuItems = [
  "Discuss",
  "Seller Dashboard",
  "Veterinary Dashboard",
  "Calendar",
  "Contacts",
  "Sales",
  "Dashboards",
  "Website",
  "Inventory",
  "Apps",
  "Settings",
];

export function TopNav({ onHomeClick, onVetDashClick, title = "Seller Dashboard" }: TopNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <div className="flex items-center h-10 px-2 text-white text-sm" style={{ backgroundColor: "#7b6ea6" }}>
        {/* Grid icon — opens app menu */}
        <div
          className="flex items-center gap-1 mr-3 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded p-1"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <Grid3X3 size={16} />
        </div>

        <span
          className="font-semibold mr-4 cursor-pointer hover:opacity-80"
          onClick={onHomeClick}
          style={{ fontSize: "14px" }}
        >
          {title}
        </span>

        {["Dashboard", "Sellers", "Sales", "Products", "Invoicing", "Inventory", "Configuration"].map((item) => (
          <span
            key={item}
            className="px-3 py-1 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded text-xs"
          >
            {item}
          </span>
        ))}

        <div className="ml-auto flex items-center gap-3">
          <div className="relative cursor-pointer">
            <Bell size={16} />
            <span
              className="absolute -top-1.5 -right-1.5 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
              style={{ backgroundColor: "#e74c3c", fontSize: "10px" }}
            >
              2
            </span>
          </div>
          <Clock size={16} className="cursor-pointer" />
          <span className="text-xs cursor-pointer">My Company</span>
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer"
            style={{ backgroundColor: "#e74c3c", color: "white" }}
          >
            A
          </div>
        </div>
      </div>

      {/* App menu dropdown */}
      {menuOpen && (
        <div
          className="absolute top-10 left-0 bg-white z-50 shadow-lg border border-gray-200 py-2"
          style={{ minWidth: "220px", borderRadius: "0 0 6px 6px" }}
        >
          {appMenuItems.map((item) => (
            <div
              key={item}
              className="px-5 py-2.5 text-sm text-gray-700 cursor-pointer hover:bg-gray-50"
              onClick={() => {
                if (item === "Seller Dashboard") onHomeClick?.();
                if (item === "Veterinary Dashboard") onVetDashClick?.();
                setMenuOpen(false);
              }}
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
