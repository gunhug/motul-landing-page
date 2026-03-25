import { X } from "lucide-react";
import type { Gift } from "../../../models/types";

interface GiftDetailModalProps {
  gift: Gift | null;
  onClose: () => void;
}

export default function GiftDetailModal({ gift, onClose }: GiftDetailModalProps) {
  if (!gift) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6 sm:absolute sm:rounded-[2rem]">
      <div className="bg-gradient-to-b from-[#E63914] to-[#EF6B42] rounded-3xl p-6 text-white w-full relative shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 rounded-full p-1"
        >
          <X size={20} />
        </button>
        <h2 className="text-3xl font-black text-center mb-6 leading-tight mt-4 uppercase">
          {gift.name}
        </h2>

        <div className="flex justify-center gap-4 mb-6">
          <img
            src={gift.image}
            alt={`${gift.name}`}
            className="w-24 rounded-xl shadow-lg border-2 border-white/20"
          />
        </div>

        <div className="text-xs space-y-4 text-white/90">
          <div>
            <p className="font-bold mb-1 text-sm text-white">
              Chi tiết quà tặng:
            </p>
            <p>
              Mô tả chi tiết về sản phẩm {gift.name}. Sản phẩm chính
              hãng, số lượng có hạn.
            </p>
          </div>
          <div>
            <p className="font-bold mb-1 text-sm text-white">
              Hướng dẫn sử dụng:
            </p>
            <p>
              Mang mã QR hoặc e-voucher đến các cửa hàng để đổi quà trực
              tiếp.
            </p>
          </div>
        </div>

        <button className="w-full mt-8 py-4 bg-white text-motul-red rounded-full font-black shadow-lg hover:bg-gray-100 transition-colors">
          ĐỔI QUÀ NGAY ({gift.points} điểm)
        </button>
      </div>
    </div>
  );
}