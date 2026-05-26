import React, { useState } from "react";
import toast from "react-hot-toast";
import { deleteFile, downloadFile, formatBytes, formatDate, fileIcon, getShareLink } from "../services/api";

export default function FileTable({ files, onDeleted }) {
  const [loadingId, setLoadingId] = useState(null);

  const copy = code => {
    navigator.clipboard.writeText(getShareLink(code));
    toast.success("Link copied!");
  };

  const download = async f => {
    setLoadingId(`dl-${f.id}`);
    try {
      const res = await downloadFile(f.shareCode);
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a"); a.href=url; a.download=f.fileName; a.click();
      URL.revokeObjectURL(url);
    } catch { toast.error("Download failed."); }
    finally { setLoadingId(null); }
  };

  const del = async f => {
    if (!window.confirm(`Delete "${f.fileName}"?`)) return;
    setLoadingId(`del-${f.id}`);
    try {
      await deleteFile(f.id);
      toast.success("Deleted.");
      onDeleted(f.id);
    } catch { toast.error("Delete failed."); }
    finally { setLoadingId(null); }
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-dark-600">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-dark-700 text-gray-400 text-left">
            <th className="px-4 py-3 font-medium">File</th>
            <th className="px-4 py-3 font-medium hidden sm:table-cell">Size</th>
            <th className="px-4 py-3 font-medium hidden md:table-cell">Uploaded</th>
            <th className="px-4 py-3 font-medium hidden lg:table-cell">Share Code</th>
            <th className="px-4 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-dark-600">
          {files.map(f => (
            <tr key={f.id} className="bg-dark-800 hover:bg-dark-700 transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{fileIcon(f.fileType)}</span>
                  <div className="min-w-0">
                    <p className="font-medium text-gray-200 truncate max-w-[160px]" title={f.fileName}>{f.fileName}</p>
                    <p className="text-xs text-gray-500 hidden sm:block">{f.fileType}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-gray-400 hidden sm:table-cell">{formatBytes(f.fileSize)}</td>
              <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{formatDate(f.createdAt)}</td>
              <td className="px-4 py-3 hidden lg:table-cell">
                <span className="font-mono text-xs text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded">{f.shareCode}</span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1.5">
                  <button onClick={() => copy(f.shareCode)} className="btn-ghost py-1.5 px-2.5 text-xs" title="Copy link">🔗</button>
                  <button onClick={() => download(f)} disabled={loadingId===`dl-${f.id}`} className="btn-ghost py-1.5 px-2.5 text-xs" title="Download">
                    {loadingId===`dl-${f.id}` ? "⏳" : "⬇️"}
                  </button>
                  <button onClick={() => del(f)} disabled={loadingId===`del-${f.id}`} className="btn-danger py-1.5 px-2.5 text-xs" title="Delete">
                    {loadingId===`del-${f.id}` ? "⏳" : "🗑️"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
