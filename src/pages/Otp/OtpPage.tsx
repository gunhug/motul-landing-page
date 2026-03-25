import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { currentUser } from "../../models/data";

export default function OtpPage() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-full max-w-[400px] h-full min-h-[100dvh] bg-motul-bg p-6 flex flex-col sm:rounded-[2rem] shadow-2xl">
        <div className="flex items-start mb-8 relative">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 text-motul-red p-2"
          >
            <ChevronLeft />
          </button>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Motul_logo.svg"
            alt="Motul Logo"
            className="h-8 mx-auto object-contain"
          />
        </div>

        <h1 className="text-3xl font-black text-motul-dark mb-2">
          Xác thực OTP
        </h1>
        <p className="text-gray-600 mb-8 text-sm">
          Mã OTP đã được gửi tới số điện thoại <br />
          <strong className="text-black">{currentUser.phone}</strong>.
        </p>

        <div className="flex justify-between gap-2 mb-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              className="w-12 h-14 rounded-2xl border-none bg-[#FCD7D0] text-center font-bold text-xl text-motul-dark focus:ring-2 ring-motul-red outline-none"
              placeholder="-"
            />
          ))}
        </div>

        <div className="text-center text-xs font-bold text-motul-dark bg-[#FCD7D0] py-2 rounded-full w-max mx-auto px-6 mb-4">
          Resend code in <span className="text-motul-red">00:59</span>
        </div>
        <div className="text-center text-sm text-gray-400 mb-8 underline cursor-pointer">
          Resend code
        </div>

        <button
          onClick={() => navigate("/home")}
          className="w-full py-4 bg-gradient-to-r from-motul-gradientStart to-motul-gradientEnd text-white rounded-full font-bold shadow-lg"
        >
          Tiếp tục
        </button>
      </div>
    </div>
  );
}
