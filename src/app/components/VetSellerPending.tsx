import { Search, ChevronDown, ChevronLeft, ChevronRight, Settings, LayoutGrid, List } from "lucide-react";
import { TopNav } from "./TopNav";

const sellers = [
  "Ahmed Veterinary Clinic",
  "Prime Pet Care",
  "Healthy Animals Ltd",
  "Vet Plus Services",
  "Animal Wellness Center",
];

interface VetSellerPendingProps {
  onSellerClick: (name: string) => void;
  onHomeClick: () => void;
  onVetDashClick: () => void;
}

function SellerRoleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="inline-block mr-1">
      <path
        d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12z"
        fill="#9ca3af"
      />
      <path
        d="M12 14.4c-4.8 0-8.4 2.4-8.4 5.4v1.2h16.8v-1.2c0-3-3.6-5.4-8.4-5.4z"
        fill="#9ca3af"
      />
      <line x1="4" y1="4" x2="20" y2="20" stroke="#9ca3af" strokeWidth="2" opacity="0.6" />
    </svg>
  );
}

export function VetSellerPending({ onSellerClick, onHomeClick, onVetDashClick }: VetSellerPendingProps) {
  return (
    <div className="flex flex-col h-screen bg-gray-100" style={{ fontFamily: "sans-serif" }}>
      <TopNav
        onHomeClick={onHomeClick}
        onVetDashClick={onVetDashClick}
        title="Veterinary Dashboard"
      />

      {/* Sub-header */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-3">
        <button
          className="border border-gray-400 text-xs px-3 py-1 rounded hover:bg-gray-50 cursor-pointer"
          style={{ color: "#555" }}
        >
          New
        </button>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <span
            className="hover:underline cursor-pointer text-purple-700"
            onClick={onVetDashClick}
          >
            Veterinary Dashboard
          </span>
          <span>/</span>
          <span className="text-gray-700 font-medium">Veterinary Approval</span>
        </div>

        <div className="ml-4 flex items-center border border-gray-300 rounded overflow-hidden" style={{ height: "28px" }}>
          <div className="px-2 flex items-center gap-1">
            <Search size={13} className="text-gray-400" />
            <input
              className="text-xs outline-none w-48 bg-transparent"
              placeholder="Search..."
            />
          </div>
          <div className="border-l border-gray-300 px-2 flex items-center h-full cursor-pointer hover:bg-gray-50">
            <ChevronDown size={13} className="text-gray-400" />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2 text-xs text-gray-600">
          <span>1-{sellers.length} / {sellers.length}</span>
          <ChevronLeft size={15} className="text-gray-400 cursor-pointer hover:text-gray-600" />
          <ChevronRight size={15} className="text-gray-400 cursor-pointer hover:text-gray-600" />
          <div className="flex border border-gray-300 rounded overflow-hidden ml-2">
            <div className="px-2 py-1 bg-gray-100 border-r border-gray-300 cursor-pointer hover:bg-gray-200">
              <LayoutGrid size={13} className="text-gray-600" />
            </div>
            <div className="px-2 py-1 cursor-pointer hover:bg-gray-100">
              <List size={13} className="text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Title row */}
      <div className="px-4 pt-3 pb-1 flex items-center gap-2">
        <span className="font-semibold text-sm text-gray-800">Veterinary Approval</span>
        <Settings size={13} className="text-gray-400 cursor-pointer" />
      </div>

      {/* Kanban grid */}
      <div className="flex-1 overflow-auto px-4 pb-4">
        <div className="grid grid-cols-4 gap-3">
          {sellers.map((name) => (
            <div
              key={name}
              className="bg-white rounded border border-gray-200 p-3 cursor-pointer hover:shadow-md transition-shadow"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
              onClick={() => onSellerClick(name)}
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-semibold text-sm text-gray-800">{name}</span>
                <span
                  className="text-xs px-2 py-0.5 rounded font-medium"
                  style={{ backgroundColor: "#fef3c7", color: "#92400e" }}
                >
                  Pending
                </span>
              </div>
              <div className="flex items-center text-xs text-gray-500 mt-1">
                <SellerRoleIcon />
                <span>Veterinarian</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
