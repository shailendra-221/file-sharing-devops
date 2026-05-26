import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { uploadFile, formatBytes } from "../services/api";

export default function DropZone({ onUploaded }) {
  const [file,      setFile]      = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress,  setProgress]  = useState(0);

  const onDrop = useCallback(accepted => { if (accepted[0]) setFile(accepted[0]); }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, multiple: false, maxSize: 100*1024*1024,
    onDropRejected: () => toast.error("File too large (max 100 MB).")
  });

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true); setProgress(0);
    try {
      const res = await uploadFile(file, setProgress);
      toast.success(`"${res.data.fileName}" uploaded!`);
      onUploaded(res.data);
      setFile(null); setProgress(0);
    } catch (e) {
      toast.error(e?.response?.data?.message || "Upload failed.");
    } finally { setUploading(false); }
  };

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div {...getRootProps()} className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200
          ${isDragActive ? "border-brand-400 bg-brand-500/10" : "border-dark-500 hover:border-brand-400 hover:bg-dark-700/40"}
          ${uploading ? "pointer-events-none opacity-60" : ""}`}>
        <input {...getInputProps()} />
        <div className="text-5xl mb-3">{isDragActive ? "📂" : "☁️"}</div>
        {isDragActive
          ? <p className="text-brand-400 font-semibold text-lg">Drop it here!</p>
          : <>
              <p className="text-gray-200 font-semibold text-lg">Drag & drop a file here</p>
              <p className="text-gray-500 text-sm mt-1">or click to browse • max 100 MB</p>
            </>
        }
      </div>

      {/* Selected file */}
      {file && !uploading && (
        <div className="flex items-center gap-3 bg-dark-700 border border-dark-500 rounded-lg p-3 animate-fade-in">
          <span className="text-2xl">📄</span>
          <div className="flex-1 min-w-0">
            <p className="text-gray-200 font-medium truncate">{file.name}</p>
            <p className="text-xs text-gray-500">{formatBytes(file.size)}</p>
          </div>
          <button onClick={() => setFile(null)} className="text-gray-500 hover:text-red-400 text-lg">✕</button>
        </div>
      )}

      {/* Progress */}
      {uploading && (
        <div className="space-y-1.5 animate-fade-in">
          <div className="flex justify-between text-xs text-gray-400">
            <span>Uploading {file?.name}…</span><span>{progress}%</span>
          </div>
          <div className="w-full bg-dark-600 rounded-full h-2">
            <div className="bg-brand-500 h-2 rounded-full transition-all duration-300" style={{width:`${progress}%`}}/>
          </div>
        </div>
      )}

      {/* Upload button */}
      <button onClick={handleUpload} disabled={!file || uploading} className="btn-primary w-full justify-center py-3 text-base">
        {uploading
          ? <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"/>Uploading…</>
          : "⬆️ Upload File"}
      </button>
    </div>
  );
}
