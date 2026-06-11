import { Settings, Search, ChevronDown, ChevronLeft, ChevronRight, MoreVertical, ShoppingBag, Users, Package, CreditCard, Star, UserCheck } from "lucide-react";
import { TopNav } from "./TopNav";

interface Badge {
  count: number | string;
  label: string;
  color: "yellow" | "green" | "red" | "blue" | "purple" | "lightblue";
  onClick?: () => void;
}

interface DashboardCard {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  accentColor: string;
  badges: Badge[];
}

function StatusBadge({ badge }: { badge: Badge }) {
  const colorMap = {
    yellow: { bg: "#fef3c7", text: "#92400e", border: "#fcd34d" },
    green: { bg: "#d1fae5", text: "#065f46", border: "#6ee7b7" },
    red: { bg: "#fee2e2", text: "#991b1b", border: "#fca5a5" },
    blue: { bg: "#dbeafe", text: "#1e40af", border: "#93c5fd" },
    purple: { bg: "#ede9fe", text: "#5b21b6", border: "#c4b5fd" },
    lightblue: { bg: "#e0f2fe", text: "#0c4a6e", border: "#7dd3fc" },
  };
  const c = colorMap[badge.color];
  return (
    <div
      className={`flex flex-col items-start px-2 py-1 rounded cursor-pointer hover:opacity-80`}
      style={{ backgroundColor: c.bg, border: `1px solid ${c.border}`, minWidth: "60px" }}
      onClick={badge.onClick}
    >
      <span className="font-bold text-sm" style={{ color: c.text }}>
        {badge.count}
      </span>
      <span className="text-xs" style={{ color: c.text }}>
        {badge.label}
      </span>
    </div>
  );
}

interface CardProps {
  card: DashboardCard;
}

function DashCard({ card }: CardProps) {
  return (
    <div
      className="bg-white rounded border border-gray-200 p-3 relative"
      style={{ borderLeft: `4px solid ${card.accentColor}`, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
    >
      <div className="absolute top-2 right-2 cursor-pointer text-gray-400 hover:text-gray-600">
        <MoreVertical size={14} />
      </div>
      <div className="flex items-center gap-2 mb-2">
        <div className="text-gray-500">{card.icon}</div>
        <div>
          <div className="font-semibold text-sm text-gray-800">{card.title}</div>
          <div className="text-xs text-gray-500">{card.subtitle}</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        {card.badges.map((badge, i) => (
          <StatusBadge key={i} badge={badge} />
        ))}
      </div>
    </div>
  );
}

interface SellerDashboardProps {
  onMedicinePendingClick: () => void;
  onVetDashClick: () => void;
}

export function SellerDashboard({ onMedicinePendingClick, onVetDashClick }: SellerDashboardProps) {
  const cards: DashboardCard[] = [
    {
      title: "Marketplace Products",
      subtitle: "Products",
      icon: <ShoppingBag size={16} style={{ color: "#3b82f6" }} />,
      accentColor: "#ef4444",
      badges: [
        { count: 5, label: "Pending", color: "yellow" },
        { count: 174, label: "Approved", color: "green" },
        { count: 0, label: "Rejected", color: "red" },
      ],
    },
    {
      title: "Marketplace Sellers",
      subtitle: "Sellers",
      icon: <Users size={16} style={{ color: "#3b82f6" }} />,
      accentColor: "#3b82f6",
      badges: [
        { count: 32, label: "Pending", color: "yellow" },
        { count: 126, label: "Approved", color: "green" },
        { count: 8, label: "Rejected", color: "red" },
      ],
    },
    {
      title: "Marketplace Orders",
      subtitle: "Orders",
      icon: <Package size={16} style={{ color: "#3b82f6" }} />,
      accentColor: "#3b82f6",
      badges: [
        { count: 0, label: "New", color: "blue" },
        { count: 0, label: "Pending", color: "yellow" },
        { count: 0, label: "Approved", color: "green" },
        { count: 0, label: "Shipped", color: "lightblue" },
        { count: 0, label: "Cancelled", color: "red" },
        { count: 0, label: "Done", color: "green" },
      ],
    },
    {
      title: "Seller Payments",
      subtitle: "Payments",
      icon: <CreditCard size={16} style={{ color: "#8b5cf6" }} />,
      accentColor: "#8b5cf6",
      badges: [
        { count: 0, label: "New Request", color: "blue" },
        { count: 0, label: "In-Progress", color: "yellow" },
        { count: 0, label: "Approved", color: "green" },
        { count: 0, label: "Paid", color: "green" },
        { count: 0, label: "Cancelled", color: "red" },
      ],
    },
    {
      title: "Marketplace stock",
      subtitle: "Marketplace Stock",
      icon: <Package size={16} style={{ color: "#14b8a6" }} />,
      accentColor: "#14b8a6",
      badges: [
        { count: 0, label: "Pending", color: "yellow" },
        { count: 0, label: "Approved", color: "green" },
        { count: 0, label: "Rejected", color: "red" },
      ],
    },
    {
      title: "Favourite Product",
      subtitle: "Favourite Products",
      icon: <Star size={16} style={{ color: "#ec4899" }} />,
      accentColor: "#ec4899",
      badges: [
        { count: 0, label: "Pending", color: "yellow" },
        { count: 0, label: "Approved", color: "green" },
        { count: 0, label: "Rejected", color: "red" },
      ],
    },
    {
      title: "Cattle Seller Approval",
      subtitle: "Cattle Seller Approval",
      icon: <SellerIcon color="#14b8a6" />,
      accentColor: "#14b8a6",
      badges: [
        { count: 8, label: "Pending", color: "yellow" },
        { count: 137, label: "Approved", color: "green" },
        { count: 0, label: "Rejected", color: "red" },
      ],
    },
    {
      title: "Feed Seller Approval",
      subtitle: "Feed Seller Approval",
      icon: <SellerIcon color="#f59e0b" />,
      accentColor: "#f59e0b",
      badges: [
        { count: 2, label: "Pending", color: "yellow" },
        { count: 22, label: "Approved", color: "green" },
        { count: 0, label: "Rejected", color: "red" },
      ],
    },
    {
      title: "Medicine Seller Approval",
      subtitle: "Medicine Seller Approval",
      icon: <SellerIcon color="#06b6d4" />,
      accentColor: "#06b6d4",
      badges: [
        { count: 8, label: "Pending", color: "yellow", onClick: onMedicinePendingClick },
        { count: 0, label: "Approved", color: "green" },
        { count: 0, label: "Rejected", color: "red" },
      ],
    },
    {
      title: "Total Buyers",
      subtitle: "Total Buyers",
      icon: <SellerIcon color="#14b8a6" />,
      accentColor: "#14b8a6",
      badges: [{ count: 94, label: "Buyer Count", color: "green" }],
    },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-100" style={{ fontFamily: "sans-serif" }}>
      <TopNav onVetDashClick={onVetDashClick} />
      {/* Sub-header */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-3">
        <span className="text-xs text-gray-500">Seller Dashboard</span>
        <Settings size={13} className="text-gray-400 cursor-pointer" />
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
          <span>1-10 / 10</span>
          <ChevronLeft size={15} className="text-gray-400 cursor-pointer hover:text-gray-600" />
          <ChevronRight size={15} className="text-gray-400 cursor-pointer hover:text-gray-600" />
        </div>
      </div>

      {/* Cards grid */}
      <div className="flex-1 overflow-auto p-4">
        <div className="grid grid-cols-3 gap-3">
          {cards.map((card, i) => (
            <DashCard key={i} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SellerIcon({ color }: { color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12z"
        fill={color}
        opacity="0.9"
      />
      <path
        d="M12 14.4c-4.8 0-8.4 2.4-8.4 5.4v1.2h16.8v-1.2c0-3-3.6-5.4-8.4-5.4z"
        fill={color}
        opacity="0.9"
      />
      <line x1="4" y1="4" x2="20" y2="20" stroke={color} strokeWidth="2" opacity="0.5" />
    </svg>
  );
}
