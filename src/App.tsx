import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "@/pages/HomePage";
import WritingPage from "@/pages/WritingPage";
import WritingArticlePage from "@/pages/WritingArticlePage";

function PortfolioRedirect() {
  window.location.replace("https://flowcv.com/resume/qjwdae4u1j");
  return <p className="p-8 text-sm text-zinc-500">Redirecting…</p>;
}

export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/portfolio" element={<PortfolioRedirect />} />
    <Route path="/writing" element={<WritingPage />} />
    <Route path="/writing/:slug" element={<WritingArticlePage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></BrowserRouter>;
}
