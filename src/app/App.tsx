import { useState } from "react";
import { SellerDashboard } from "./components/SellerDashboard";
import { MedicineSellerPending } from "./components/MedicineSellerPending";
import { MedicineSellerDetail } from "./components/MedicineSellerDetail";
import { VetDashboard } from "./components/VetDashboard";

type Screen = "seller-dashboard" | "vet-dashboard" | "pending-list" | "seller-detail";

const SELLERS = [
  "Rahman Pharma",
  "Al-Shifa Pharmacy",
  "Noor Drug House",
  "City Vet Pharma",
  "Siddiq Medicines",
  "Green Cross Ltd.",
  "Apex Animal Health",
  "Bismillah Pharma",
];

export default function App() {
  const [screen, setScreen] = useState<Screen>("seller-dashboard");
  const [selectedSellerIdx, setSelectedSellerIdx] = useState(0);

  const handleSellerClick = (name: string) => {
    const idx = SELLERS.indexOf(name);
    setSelectedSellerIdx(idx >= 0 ? idx : 0);
    setScreen("seller-detail");
  };

  return (
    <div className="size-full">
      {screen === "seller-dashboard" && (
        <SellerDashboard
          onMedicinePendingClick={() => setScreen("pending-list")}
          onVetDashClick={() => setScreen("vet-dashboard")}
        />
      )}
      {screen === "vet-dashboard" && (
        <VetDashboard
          onHomeClick={() => setScreen("seller-dashboard")}
        />
      )}
      {screen === "pending-list" && (
        <MedicineSellerPending
          onSellerClick={handleSellerClick}
          onHomeClick={() => setScreen("seller-dashboard")}
          onVetDashClick={() => setScreen("vet-dashboard")}
        />
      )}
      {screen === "seller-detail" && (
        <MedicineSellerDetail
          sellerName={SELLERS[selectedSellerIdx]}
          sellerIndex={selectedSellerIdx}
          totalSellers={SELLERS.length}
          onBack={() => setScreen("pending-list")}
          onHomeClick={() => setScreen("seller-dashboard")}
          onVetDashClick={() => setScreen("vet-dashboard")}
          onPrev={() => setSelectedSellerIdx((i) => Math.max(0, i - 1))}
          onNext={() => setSelectedSellerIdx((i) => Math.min(SELLERS.length - 1, i + 1))}
        />
      )}
    </div>
  );
}
