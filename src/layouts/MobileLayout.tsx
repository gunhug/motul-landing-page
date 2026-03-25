import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Home, QrCode, Gift, UserCircle } from "lucide-react";

export default function MobileLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/home", icon: Home, label: "Trang chủ" },
    { path: "/scan", icon: QrCode, label: "Quét mã" },
    { path: "/gifts", icon: Gift, label: "Quà tặng" },
    { path: "/profile", icon: UserCircle, label: "Tài khoản" },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-full max-w-[400px] h-[100dvh] max-h-[850px] bg-motul-bg relative overflow-hidden flex flex-col shadow-2xl sm:rounded-[2rem] sm:border-8 border-gray-800">
        <div className="flex-1 overflow-y-auto pb-20 scrollbar-hide">
          <Outlet />
        </div>
        <div className="absolute bottom-0 w-full bg-white flex justify-around py-3 border-t border-gray-100 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] rounded-t-3xl z-40">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.includes(item.path);
            const activeClass =
              item.path === "/profile" && isActive
                ? "bg-pink-100 text-motul-red"
                : "";

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center p-2 px-5 rounded-2xl transition-all ${isActive ? `bg-red-50 text-motul-red ${activeClass}` : "text-gray-400"}`}
              >
                <Icon size={24} />
                <span className="text-[10px] mt-1 font-semibold">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
