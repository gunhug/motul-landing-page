import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Phone, Mail, Calendar } from "lucide-react";

export default function AuthPage() {
  const [tab, setTab] = useState<"register" | "login">("register");
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-full max-w-[400px] h-full min-h-[100dvh] bg-motul-bg p-6 flex flex-col sm:rounded-[2rem] shadow-2xl">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Motul_logo.svg"
          alt="Motul Logo"
          className="h-8 mx-auto object-contain"
        />
        <h1 className="text-2xl font-black text-center text-motul-dark mb-2">
          Quét mã – Đăng ký
          <br />
          Nhận quà ngay
        </h1>
        <p className="text-center text-sm text-gray-500 mb-6 px-4">
          Đăng ký ngay để nhận quà liền tay. Chỉ cần vài bước đơn giản!
        </p>

        <div className="flex bg-[#FFEDEC] rounded-full p-1 mb-6 shadow-sm">
          <button
            className={`flex-1 py-3 rounded-full text-sm font-bold ${tab === "register" ? "bg-white shadow text-motul-red" : "text-gray-400"}`}
            onClick={() => setTab("register")}
          >
            Đăng ký
          </button>
          <button
            className={`flex-1 py-3 rounded-full text-sm font-bold ${tab === "login" ? "bg-white shadow text-motul-red" : "text-gray-400"}`}
            onClick={() => setTab("login")}
          >
            Đăng nhập
          </button>
        </div>

        <div className="space-y-4 flex-1">
          {tab === "register" && (
            <div className="relative">
              <input
                type="text"
                placeholder="Nhập họ và tên"
                className="w-full p-4 rounded-2xl border border-gray-200 outline-none pr-10 text-sm"
              />
              <User
                className="absolute right-4 top-4 text-gray-400"
                size={20}
              />
            </div>
          )}
          <div className="relative">
            <input
              type="tel"
              placeholder="Nhập số điện thoại"
              className="w-full p-4 rounded-2xl border border-gray-200 outline-none pr-10 text-sm"
            />
            <Phone className="absolute right-4 top-4 text-gray-400" size={20} />
          </div>
          {tab === "register" && (
            <>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-4 rounded-2xl border border-gray-200 outline-none pr-10 text-sm"
                />
                <Mail
                  className="absolute right-4 top-4 text-gray-400"
                  size={20}
                />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="mm/dd/yyyy"
                  className="w-full p-4 rounded-2xl border border-gray-200 outline-none pr-10 text-sm"
                />
                <Calendar
                  className="absolute right-4 top-4 text-gray-400"
                  size={20}
                />
              </div>
              <div className="flex gap-2 mt-2">
                <button className="flex-1 py-3 bg-white rounded-xl border border-gray-200 text-sm font-medium">
                  Nam
                </button>
                <button className="flex-1 py-3 bg-motul-dark text-white rounded-xl text-sm font-medium shadow-md">
                  Nữ
                </button>
                <button className="flex-1 py-3 bg-white rounded-xl border border-gray-200 text-sm font-medium">
                  Khác
                </button>
              </div>
            </>
          )}
        </div>

        <button
          onClick={() => navigate("/otp")}
          className="w-full py-4 mt-6 bg-gradient-to-r from-motul-gradientStart to-motul-gradientEnd text-white rounded-full font-bold shadow-lg shadow-red-500/30"
        >
          {tab === "register" ? "Đăng ký" : "Đăng nhập"}
        </button>
      </div>
    </div>
  );
}
