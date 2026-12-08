import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { HomePage } from "./HomePage";
import { LoginPage } from "./LoginPage";
import { NotFoundPage } from "./NotFoundPage";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <main className="min-h-svh bg-gray-50 px-4 py-12">
        <div className="mx-auto flex max-w-[640px] flex-col gap-4">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  );
}
