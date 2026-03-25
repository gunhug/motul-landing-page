import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Scanner } from "@yudiel/react-qr-scanner";
import { QrCode } from "lucide-react";
import { currentUser, giftsList } from "../../models/data";

export default function HomePage() {
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleScan = (text: string) => {
    if (text) {
      setScanResult(text);
      setIsScanning(false);
    }
  };

  return (
    <div className="pb-32 relative min-h-full">
      <div className="h-44 bg-gray-950 relative flex items-center justify-center overflow-hidden p-4">
        <img
          src="https://media.licdn.com/dms/image/v2/D4E12AQFnMEHH-C6nIg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1710859096001?e=2147483647&v=beta&t=6ee5XUB_jtoiH1z3gU5YTyNBxyrxdSzeFSFjxQ1K8aE"
          alt="Chat Tu Khi Chat"
          className="w-full"
        />
      </div>

      <div className="mx-4 -mt-8 relative z-20 flex bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        <div className="p-4 flex-1">
          <div className="text-xs text-gray-500 mb-1">Xin chào,</div>
          <div className="font-bold text-lg text-motul-dark">
            {currentUser.name}
          </div>
        </div>
        <div className="bg-motul-orange px-6 py-4 text-white flex flex-col items-center justify-center">
          <span className="font-black text-2xl">{currentUser.points}</span>
          <span className="text-[10px] font-medium uppercase">điểm</span>
        </div>
      </div>

      <div className="mx-4 mt-6 bg-gradient-to-b from-[#E63914] to-[#F16B48] rounded-3xl p-6 shadow-xl relative overflow-hidden">
        {/*
          Cập nhật thẻ "CHIẾN DỊCH MỚI":
          - Chuyển vào góc trên bên trái của vùng màu đỏ.
          - Thêm nền đỏ, chữ trắng, icon ngôi sao trắng.
          - Căn lề trái.
        */}
        <div className="flex justify-center mb-4">
          <span className="bg-red-800 text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
            CHIẾN DỊCH MỚI
          </span>
        </div>

        {/* Chữ in đậm và căn giữa như UI */}
        <div className="text-center">
          <h2 className="text-3xl font-black text-white leading-tight mb-2 uppercase">
            Quét mã
            <br />
            săn điểm
          </h2>
          <p className="text-white/90 text-lg mb-6 px-4">
            Nhận ngay ưu đãi cực khủng khi quét mã QR trên nắp chai Motul chính
            hãng.
          </p>

          {isScanning ? (
            <div className="bg-white p-2 rounded-2xl relative overflow-hidden h-64 border-4 border-dashed border-red-300">
              <Scanner
                onScan={(detectedCodes) => {
                  if (detectedCodes && detectedCodes.length > 0) {
                    handleScan(detectedCodes[0].rawValue);
                  }
                }}
                onError={(error) => console.log(error)}
                scanDelay={1000}
              />
              <button
                onClick={() => setIsScanning(false)}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-motul-red px-4 py-1 rounded-full text-xs font-bold shadow-md z-10"
              >
                Đóng Camera
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => setIsScanning(true)}
                className="bg-white text-motul-red font-black py-3 px-8 rounded-full mb-2 inline-flex items-center gap-2 shadow-lg z-10 relative"
              >
                <QrCode size={20} /> BẮT ĐẦU SĂN ĐIỂM
              </button>

              <div className="mt-6 flex justify-center w-full">
                <img
                  src="https://shop2banh.vn/images/2024/12/20241209_b1df8ecbcacb6cba612d0a0d0fbe50b0_1733730007.jpg"
                  alt="Product Bottle"
                  className="w-full h-auto object-cover rounded-3xl shadow-md"
                />
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mx-4 mt-8">
        <div className="bg-motul-orange text-white text-center py-2.5 rounded-xl font-bold mb-4 shadow-sm text-sm">
          QUÀ TẶNG
        </div>
        <div className="space-y-3">
          {giftsList.slice(0, 3).map((gift) => (
            <div
              key={gift.id}
              className="flex bg-white rounded-2xl p-3 border border-red-50 shadow-sm items-center gap-4"
            >
              <img
                src={gift.image}
                alt={gift.name}
                className="w-16 h-20 object-cover rounded-xl"
              />
              <div className="flex-1">
                <h3 className="font-black text-motul-dark text-sm uppercase">
                  {gift.name}
                </h3>
                <p className="text-[10px] text-gray-500 mt-1">
                  Thời gian: {gift.date}
                </p>
                <p className="text-[10px] text-gray-500">
                  Còn lại: {gift.left}
                </p>
              </div>
              <div className="text-motul-red text-xs font-black">
                {gift.points} điểm
              </div>
            </div>
          ))}
        </div>
        <button
          className="w-full mt-4 py-3 bg-white text-motul-red border border-red-100 rounded-full font-bold shadow-sm text-sm"
          onClick={() => navigate("/gifts")}
        >
          XEM THÊM QUÀ
        </button>
      </div>

      {/* Modal Popup khi quét thành công */}
      {scanResult && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6 sm:absolute sm:rounded-[2rem]">
          <div className="bg-gradient-to-b from-[#E63914] to-[#EF6B42] rounded-3xl p-8 text-white w-full text-center shadow-2xl transform scale-100 animate-pulse">
            <h2 className="text-2xl font-black mb-2 uppercase">
              Chúc mừng!
              <br />
              Bạn đã nhận được
            </h2>
            <div className="text-6xl font-black text-yellow-300 drop-shadow-lg my-4">
              +2
            </div>
            <p className="text-sm font-bold mb-2">Điểm tích luỹ</p>
            <p className="text-xs text-white/80 mb-8">
              Tham gia tiếp chương trình để nhận thêm nhiều phần quà nhé!
            </p>
            <button
              onClick={() => setScanResult(null)}
              className="bg-white text-motul-red font-bold py-3 px-8 rounded-full w-full"
            >
              ĐỔI QUÀ NGAY
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
