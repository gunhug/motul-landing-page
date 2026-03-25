import { useState } from "react";
import { Gift as GiftIcon } from "lucide-react";
import { currentUser, giftsList } from "../../models/data";
import type { Gift } from "../../models/types";
import GiftDetailModal from "./components/GiftDetailModal";

export default function GiftsPage() {
  const [tab, setTab] = useState<"shop" | "myGifts">("shop");
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);

  return (
    <div className="p-4 bg-motul-bg min-h-full">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Motul_logo.svg"
        alt="Motul Logo"
        className="h-8 object-contain mb-6 mt-4"
      />

      <div className="bg-gradient-to-r from-motul-gradientStart to-motul-gradientEnd rounded-3xl p-6 text-white flex justify-between items-center mb-6 shadow-lg">
        <div>
          <div className="text-lg font-bold opacity-90">ĐIỂM HIỆN CÓ</div>
          <div className="text-4xl font-black">
            {currentUser.points.toLocaleString()}{" "}
            <span className="text-sm font-normal">điểm</span>
          </div>
        </div>
        <GiftIcon size={80} className="opacity-30" />
      </div>

      <div className="flex bg-white rounded-full p-1 mb-6 shadow-sm">
        <button
          onClick={() => setTab("shop")}
          className={`flex-1 py-3 rounded-full text-xs font-black transition-all ${tab === "shop" ? "bg-white shadow text-motul-red" : "text-gray-400"}`}
        >
          QUÀ TẶNG
        </button>
        <button
          onClick={() => setTab("myGifts")}
          className={`flex-1 py-3 rounded-full text-xs font-black transition-all ${tab === "myGifts" ? "bg-white shadow text-motul-red" : "text-gray-400"}`}
        >
          VÍ QUÀ CỦA TÔI
        </button>
      </div>

      <div className="space-y-3">
        {giftsList.map((gift) => (
          <div
            key={gift.id}
            onClick={() => setSelectedGift(gift)}
            className="flex bg-white rounded-2xl p-3 border border-motul-orange/30 shadow-sm items-center gap-4 cursor-pointer hover:shadow-md transition-shadow"
          >
            <img
              src={gift.image}
              alt={gift.name}
              className="w-16 h-20 object-cover rounded-xl"
            />
            <div className="flex-1">
              <h3 className="font-black text-motul-dark text-sm uppercase leading-tight">
                {gift.name}
              </h3>
              <p className="text-[10px] text-gray-500 mt-1">
                {tab === "shop" ? "Thời gian" : "Hạn sử dụng"}: {gift.date}
              </p>
              {tab === "shop" && (
                <p className="text-[10px] text-gray-500">
                  Còn lại: {gift.left}
                </p>
              )}
              {tab === "myGifts" && (
                <button className="mt-1 text-[10px] text-motul-red font-black">
                  SỬ DỤNG NGAY
                </button>
              )}
            </div>
            {tab === "shop" && (
              <div className="text-motul-red text-xs font-black">
                {gift.points} điểm
              </div>
            )}
          </div>
        ))}
      </div>

      <GiftDetailModal
        gift={selectedGift}
        onClose={() => setSelectedGift(null)}
      />
    </div>
  );
}
