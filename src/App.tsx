import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MobileLayout from "./layouts/MobileLayout";
import AuthPage from "./pages/Auth/AuthPage";
import OtpPage from "./pages/Otp/OtpPage";
import HomePage from "./pages/Home/HomePage";
import GiftsPage from "./pages/Gifts/GiftsPage";
import AccountPage from "./pages/Account/AccountPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/otp" element={<OtpPage />} />

        <Route element={<MobileLayout />}>
          <Route path="/home" element={<HomePage />} />
          <Route
            path="/scan"
            element={
              <div className="p-6 text-center mt-20 font-bold text-gray-500">
                Màn hình Quét mã
              </div>
            }
          />
          <Route path="/gifts" element={<GiftsPage />} />
          <Route path="/profile" element={<AccountPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
