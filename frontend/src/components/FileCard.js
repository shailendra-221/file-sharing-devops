import React, { useState } from "react";
import toast from "react-hot-toast";
import { deleteFile, downloadFile, formatBytes, formatDate, getFileIcon, getShareLink } from "../services/api";

const FileCard = ({ file, onDeleted }) => {
  const [deleting,     setDeleting]     = useState(false);
  const [downloading,  setDownloading]  = useState(false);

  const handleCopyLink = () => {
    const link = getShareLink(file.shareCode);
    navigator.clipboard.writeText(link).then(() => {
      toast.success("Share link copied to clipboard!");
    });
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const res = await downloadFile(file.shareCode);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a   = document.createElement("a");
      a.href = url;
      a.download = file.fileName;
      a.click();
      window.URL.revokeObjectURL(url);
      toast.success("Download started!");
    } catch {
      toast.error("Download failed.");
    } finally {
      setDownloading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${file.fileName}"? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      await deleteFile(file.id);
      toast.success("File deleted.");
      onDeleted(file.id);
    } catch {
      toast.error("Delete failed.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="card hover:border-dark-500 transition-all duration-200 group animate-fade-in">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="text-3xl flex-shrink-0">{getFileIcon(file.fileType)}</div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-100 truncate text-sm md:text-base" title={file.fileName}>
            {file.fileName}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs text-gray-500">
            <span>{formatBytes(file.fileSize)}</span>
            <span>{file.fileType}</span>
            <span>{formatDate(file.createdAt)}</span>
          </div>
          {/* Share code badge */}
          <span className="badge bg-brand-500/10 text-brand-400 mt-2 font-mono">
            {file.shareCode}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-dark-600">
        <button onClick={handleCopyLink} className="btn-ghost">
          🔗 Copy Link
        </button>
        <button onClick={handleDownload} disabled={downloading} className="btn-ghost">
          {downloading ? "⏳ Downloading…" : "⬇️ Download"}
        </button>
        <button onClick={handleDelete} disabled={deleting} className="btn-danger ml-auto">
          {deleting ? "⏳" : "🗑️"} Delete
        </button>
      </div>
    </div>
  );
};

export default FileCard;
