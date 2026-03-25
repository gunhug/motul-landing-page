import { Mail, Phone, Venus, Cake, Pencil, LogOut } from "lucide-react";
import { currentUser } from "../../models/data";
import { useNavigate } from "react-router-dom";

export default function AccountPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-[#FFF5F3] p-6 relative overflow-y-auto scrollbar-hide pb-24 pt-10">
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-100/60 rounded-full filter blur-[60px] opacity-80 z-0"></div>

      <div className="flex justify-start mb-6 z-10">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Motul_logo.svg"
          alt="Motul Logo"
          className="h-8 object-contain"
        />
      </div>
      <h1 className="text-4xl font-black text-[#4A2511] mb-8 z-10 tracking-tight">
        Tài khoản
      </h1>

      <div className="w-full shrink-0 bg-white rounded-[2rem] p-8 shadow-sm mb-6 relative overflow-hidden flex flex-col items-center">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FAF0E6] rounded-bl-full z-0 -mr-4 -mt-4"></div>

        <div className="z-10 relative flex flex-col items-center w-full">
          <h2 className="text-2xl font-black text-[#4A2511] mb-5">
            {currentUser.name}
          </h2>
          <div className="flex gap-3">
            <span className="bg-[#C5D9FB] text-[#2952A3] text-[10px] font-black px-4 py-2 rounded-full tracking-wider">
              {currentUser.points.toLocaleString()} POINTS
            </span>
            <span className="bg-[#FFCC00] text-[#7A6200] text-[10px] font-black px-4 py-2 rounded-full tracking-wider">
              {currentUser.rewardsCount} REWARDS
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-10 relative z-10">
        {[
          { icon: Mail, label: "EMAIL", value: currentUser.email },
          { icon: Phone, label: "PHONE NUMBER", value: currentUser.phone },
          { icon: Venus, label: "GENDER", value: currentUser.gender },
          {
            icon: Cake,
            label: "DATE OF BIRTH",
            value: currentUser.dateOfBirth,
          },
        ].map((item, index) => (
          <div
            key={index}
            className="flex bg-[#FFF0EB] rounded-3xl p-4 items-center gap-4"
          >
            <div className="bg-[#F8E1DC] p-3 rounded-full">
              <item.icon size={20} className="text-[#B94A38]" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-[#A93226]/70 font-black tracking-wider mb-0.5">
                {item.label}
              </p>
              <p className="text-sm font-bold text-[#4A2511]">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4 relative z-10">
        <button className="w-full flex justify-center items-center gap-2 py-4 bg-gradient-to-r from-[#E25430] to-[#F2724F] text-white rounded-full font-bold shadow-[0_8px_20px_rgba(226,84,48,0.3)] hover:opacity-90 transition-opacity">
          <Pencil size={18} />
          Edit Profile
        </button>
        <button
          onClick={() => navigate("/auth")}
          className="w-full flex justify-center items-center gap-2 py-4 bg-transparent text-[#A93226] border border-[#ECAFA6] rounded-full font-bold hover:bg-white/50 transition-colors"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
