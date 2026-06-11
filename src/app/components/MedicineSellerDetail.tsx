import { useState } from "react";
import { ChevronLeft, ChevronRight, Settings, Camera } from "lucide-react";
import { TopNav } from "./TopNav";

type Status = "draft" | "pending" | "approved" | "rejected";

interface MedicineSellerDetailProps {
  sellerName: string;
  sellerIndex: number;
  totalSellers: number;
  onBack: () => void;
  onHomeClick: () => void;
  onVetDashClick: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function MedicineSellerDetail({
  sellerName,
  sellerIndex,
  totalSellers,
  onBack,
  onHomeClick,
  onVetDashClick,
  onPrev,
  onNext,
}: MedicineSellerDetailProps) {
  const [status, setStatus] = useState<Status>("pending");
  const [rejectionReason, setRejectionReason] = useState("");
  const [approvedAt, setApprovedAt] = useState("");
  const [rejectedAt, setRejectedAt] = useState("");
  const [requestedAt] = useState("2024-03-15 10:22");

  const handleApprove = () => {
    // Rejection reason is ignored when Approve is clicked
    setStatus("approved");
    setApprovedAt(new Date().toLocaleString());
    setRejectedAt("");
  };

  const handleReject = () => {
    setStatus("rejected");
    setRejectedAt(new Date().toLocaleString());
    setApprovedAt("");
  };

  const statusSteps: { key: Status; label: string }[] = [
    { key: "draft", label: "Draft" },
    { key: "pending", label: "Pending" },
    { key: "approved", label: "Approved" },
    { key: "rejected", label: "Rejected" },
  ];

  const currentIdx = statusSteps.findIndex((s) => s.key === status);

  return (
    <div className="flex flex-col h-screen bg-gray-100" style={{ fontFamily: "sans-serif" }}>
      <TopNav onHomeClick={onHomeClick} onVetDashClick={onVetDashClick} />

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
            onClick={onHomeClick}
          >
            Seller Dashboard
          </span>
          <span>/</span>
          <span
            className="hover:underline cursor-pointer text-purple-700"
            onClick={onBack}
          >
            Medicine Seller Pending
          </span>
        </div>

        <div className="ml-auto flex items-center gap-3 text-xs text-gray-600">
          <span>{sellerIndex + 1} / {totalSellers}</span>
          <ChevronLeft
            size={15}
            className="text-gray-400 cursor-pointer hover:text-gray-600"
            onClick={onPrev}
          />
          <ChevronRight
            size={15}
            className="text-gray-400 cursor-pointer hover:text-gray-600"
            onClick={onNext}
          />
        </div>
      </div>

      {/* Record ID row */}
      <div className="bg-white border-b border-gray-100 px-4 py-1.5 flex items-center gap-2">
        <span className="text-sm font-semibold text-gray-700">MED-00042</span>
        <Settings size={13} className="text-gray-400 cursor-pointer" />
      </div>

      {/* Action buttons + status pipeline */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-3">
        <button
          onClick={handleApprove}
          className="text-white text-xs px-4 py-1.5 rounded cursor-pointer hover:opacity-90 font-medium"
          style={{ backgroundColor: "#7b6ea6" }}
        >
          Approve
        </button>
        <button
          onClick={handleReject}
          className="border border-gray-300 text-xs px-4 py-1.5 rounded cursor-pointer hover:bg-gray-50 text-gray-700 font-medium"
        >
          Reject
        </button>

        {/* Status pipeline */}
        <div className="ml-auto flex items-center">
          {statusSteps.map((step, i) => {
            const isActive = step.key === status;
            const isPast = i < currentIdx;
            const isRejected = step.key === "rejected";
            return (
              <div key={step.key} className="flex items-center">
                {i > 0 && (
                  <div
                    className="w-5 h-0 border-t-4 border-b-4 border-l-4"
                    style={{
                      borderTopColor: "transparent",
                      borderBottomColor: "transparent",
                      borderLeftColor: isActive || (isPast && step.key !== "rejected") ? "#7b6ea6" : "#e5e7eb",
                    }}
                  />
                )}
                <div
                  className="px-4 py-1.5 text-xs font-medium relative"
                  style={{
                    backgroundColor: isActive
                      ? isRejected
                        ? "#fee2e2"
                        : "#7b6ea6"
                      : isPast
                      ? "#ede9fe"
                      : "#f3f4f6",
                    color: isActive
                      ? isRejected
                        ? "#991b1b"
                        : "white"
                      : isPast
                      ? "#5b21b6"
                      : "#9ca3af",
                  }}
                >
                  {step.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-white rounded border border-gray-200 p-5" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          {/* Avatar section */}
          <div className="flex justify-between items-start mb-5">
            <div>
              <div className="text-xs text-gray-400 mb-1">Avatar</div>
            </div>
            <div
              className="w-20 h-20 border border-gray-200 rounded flex items-center justify-center bg-gray-50"
            >
              <Camera size={28} className="text-gray-300" />
            </div>
          </div>

          {/* Two-column info layout */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-0">
            {/* Left column */}
            <div>
              <InfoRow label="Request Reference" value="MED-00042" />
              <InfoRow label="User" value={sellerName} />
              <InfoRow label="Role" value="Medicine Seller" />
              <InfoRow label="Phone Number" value="01234567890" />
              <InfoRow label="Pharmacy Name" value="Rahman Pharma Ltd." />
              <InfoRow label="District" value="Cox's Bazar" />
              <InfoRow label="Upazila" value="Coxs Bazar Sadar" />

              {/* Rejection Reason — hidden when approved, static when rejected */}
              {status !== "approved" && (
                <div className="pt-3">
                  <div className="font-bold text-xs text-gray-800 border-b border-gray-200 pb-1 mb-2">
                    REJECTION REASON
                  </div>
                  {status === "rejected" ? (
                    <div
                      className="w-full border border-gray-200 rounded text-sm p-2 bg-gray-50 min-h-16"
                      style={{ color: "#374151" }}
                    >
                      {rejectionReason || <span className="text-gray-400 italic">No reason provided.</span>}
                    </div>
                  ) : (
                    <textarea
                      className="w-full border border-gray-200 rounded text-sm p-2 resize-none outline-none focus:border-purple-400"
                      rows={4}
                      placeholder=""
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      style={{ color: "#374151" }}
                    />
                  )}
                </div>
              )}
            </div>

            {/* Right column */}
            <div>
              <InfoRow label="Requested At" value={requestedAt} />
              <InfoRow label="Approved At" value={approvedAt} />
              <InfoRow label="Rejected At" value={rejectedAt} />
            </div>
          </div>

          {/* NID Information section */}
          <div className="mt-6 mb-2">
            <div className="font-bold text-xs text-gray-800 border-b border-gray-200 pb-1 mb-3">
              NID INFORMATION
            </div>
            <div className="grid grid-cols-2 gap-x-12">
              <div>
                <InfoRow label="NID Number" value="1234567890" />
                <div className="py-2">
                  <div className="text-xs text-gray-400 mb-1">NID Front Image</div>
                  <div className="w-24 h-16 border border-gray-200 rounded flex items-center justify-center bg-gray-50">
                    <Camera size={18} className="text-gray-300" />
                  </div>
                </div>
                <div className="py-2">
                  <div className="text-xs text-gray-400 mb-1">NID Back Image</div>
                  <div className="w-24 h-16 border border-gray-200 rounded flex items-center justify-center bg-gray-50">
                    <Camera size={18} className="text-gray-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Drug License section */}
          <div className="mt-6 mb-2">
            <div className="font-bold text-xs text-gray-800 border-b border-gray-200 pb-1 mb-3">
              DRUG LICENSE
            </div>
            <div className="grid grid-cols-2 gap-x-12">
              <div>
                <InfoRow label="Drug License No." value="DL-2024-00891" />
                <div className="py-2">
                  <div className="text-xs text-gray-400 mb-1">Drug License Image</div>
                  <div className="w-24 h-16 border border-gray-200 rounded flex items-center justify-center bg-gray-50">
                    <Camera size={18} className="text-gray-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Documents section */}
          <div className="mt-4 mb-2">
            <div className="font-bold text-xs text-gray-800 border-b border-gray-200 pb-1 mb-3">
              BUSINESS DOCUMENTS
            </div>
            <div className="grid grid-cols-2 gap-x-12">
              <div>
                <InfoRow label="TIN Number" value="" />
                <div className="py-2">
                  <div className="text-xs text-gray-400 mb-1">Trade License</div>
                  <div className="w-24 h-16 border border-gray-200 rounded flex items-center justify-center bg-gray-50">
                    <Camera size={18} className="text-gray-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="py-1.5 border-b border-gray-100 flex gap-4">
      <span className="text-xs text-gray-400 w-36 shrink-0">{label}</span>
      <span className="text-xs text-gray-700 font-medium">{value}</span>
    </div>
  );
}
