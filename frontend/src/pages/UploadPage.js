import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import DropZone from "../components/DropZone";
import { formatBytes, getShareLink } from "../services/api";

export default function UploadPage() {
  const [uploaded, setUploaded] = useState(null);

  const copy = () => {
    navigator.clipboard.writeText(getShareLink(uploaded.shareCode));
    toast.success("Link copied!");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">Upload a File</h1>
        <p className="text-gray-400">Drag & drop or click to select. Get an instant shareable link.</p>
      </div>

      <div className="card">
        <DropZone onUploaded={setUploaded} />
      </div>

      {uploaded && (
        <div className="card border-green-500/40 bg-green-500/5 animate-fade-in space-y-4">
          <p className="text-green-400 font-semibold text-lg">✅ Upload Successful!</p>
          <div className="text-sm divide-y divide-dark-600">
            {[
              ["File name",  uploaded.fileName],
              ["Size",       formatBytes(uploaded.fileSize)],
              ["Share code", uploaded.shareCode],
              ["Link",       getShareLink(uploaded.shareCode)],
            ].map(([k,v]) => (
              <div key={k} className="flex justify-between py-2">
                <span className="text-gray-500">{k}</span>
                <span className="text-gray-200 font-mono text-xs max-w-[220px] truncate text-right">{v}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 pt-1">
            <button onClick={copy} className="btn-primary flex-1 justify-center">🔗 Copy Share Link</button>
            <button onClick={() => setUploaded(null)} className="btn-ghost">Upload Another</button>
          </div>
        </div>
      )}

      <p className="text-center text-gray-600 text-sm">
        View all files on the <Link to="/files" className="text-brand-400 hover:underline">Files page</Link>
      </p>
    </div>
  );
}
