import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getFileMeta, downloadFile, formatBytes, formatDate, fileIcon } from "../services/api";
import Spinner from "../components/Spinner";

export default function SharePage() {
  const { code } = useParams();
  const [file,  setFile]  = useState(null);
  const [loading,setLoading]=useState(true);
  const [error,  setError] = useState(null);
  const [dl,     setDl]    = useState(false);

  useEffect(() => {
    getFileMeta(code).then(r => setFile(r.data))
      .catch(e => setError(e?.response?.data?.message || "File not found."))
      .finally(() => setLoading(false));
  }, [code]);

  const handleDl = async () => {
    setDl(true);
    try {
      const res = await downloadFile(code);
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a"); a.href=url; a.download=file.fileName; a.click();
      URL.revokeObjectURL(url);
      toast.success("Download started!");
    } catch { toast.error("Download failed."); }
    finally { setDl(false); }
  };

  if (loading) return <div className="flex justify-center items-center min-h-[60vh]"><Spinner size="lg" text="Loading…"/></div>;

  if (error) return (
    <div className="max-w-md mx-auto px-4 py-20 text-center">
      <p className="text-5xl mb-4">⚠️</p>
      <h2 className="text-2xl font-bold text-white mb-2">File Not Found</h2>
      <p className="text-gray-400 mb-8">{error}</p>
      <Link to="/" className="btn-primary inline-flex">← Home</Link>
    </div>
  );

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-6">
      <div className="card space-y-5 text-center">
        <div className="text-6xl">{fileIcon(file.fileType)}</div>
        <div>
          <h1 className="text-xl font-bold text-white break-all">{file.fileName}</h1>
          <p className="text-gray-500 text-sm">{file.fileType}</p>
        </div>
        <div className="bg-dark-700 rounded-xl divide-y divide-dark-600 text-sm text-left">
          {[["Size",formatBytes(file.fileSize)],["Uploaded",formatDate(file.createdAt)],["Code",file.shareCode]].map(([k,v]) => (
            <div key={k} className="flex justify-between px-4 py-3">
              <span className="text-gray-500">{k}</span>
              <span className="text-gray-200 font-mono text-xs">{v}</span>
            </div>
          ))}
        </div>
        <button onClick={handleDl} disabled={dl} className="btn-primary w-full justify-center py-3 text-base">
          {dl ? <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"/>Downloading…</> : "⬇️ Download File"}
        </button>
      </div>
      <p className="text-center text-gray-600 text-sm">
        <Link to="/upload" className="text-brand-400 hover:underline">Upload your own file →</Link>
      </p>
    </div>
  );
}
