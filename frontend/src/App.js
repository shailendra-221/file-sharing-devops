import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar   from "./components/Navbar";
import HomePage  from "./pages/HomePage";
import UploadPage from "./pages/UploadPage";
import FilesPage  from "./pages/FilesPage";
import SharePage  from "./pages/SharePage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/"             element={<HomePage  />} />
            <Route path="/upload"       element={<UploadPage/>} />
            <Route path="/files"        element={<FilesPage />} />
            <Route path="/share/:code"  element={<SharePage />} />
          </Routes>
        </main>
      </div>
      <Toaster position="top-right" toastOptions={{
        style: { background:"#21262d", color:"#e6edf3", border:"1px solid #30363d" },
        success:{ iconTheme:{ primary:"#3fb950", secondary:"#21262d" } },
        error:  { iconTheme:{ primary:"#f85149", secondary:"#21262d" } },
      }}/>
    </Router>
  );
}
