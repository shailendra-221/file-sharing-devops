import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getAllFiles } from "../services/api";
import FileTable from "../components/FileTable";
import Spinner   from "../components/Spinner";

export default function FilesPage() {
  const [files,   setFiles]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try { const r = await getAllFiles(); setFiles(r.data); }
    catch { toast.error("Could not load files."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = files.filter(f =>
    f.fileName.toLowerCase().includes(search.toLowerCase()) ||
    f.shareCode.toLowerCase().includes(search.toLowerCase()) ||
    (f.fileType||"").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">My Files</h1>
          <p className="text-gray-400 mt-1">{files.length} file{files.length!==1?"s":""} total</p>
        </div>
        <Link to="/upload" className="btn-primary">⬆️ Upload New File</Link>
      </div>

      {/* Search + refresh */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
          <input className="input-field pl-9" placeholder="Search by name, type or share code…"
            value={search} onChange={e => setSearch(e.target.value)}/>
        </div>
        <button onClick={load} className="btn-ghost px-4" title="Refresh">🔄</button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="py-20 flex justify-center"><Spinner size="lg" text="Loading files…"/></div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-5xl mb-4">{search ? "🔍" : "📂"}</p>
          <p className="text-gray-300 font-semibold text-lg">
            {search ? "No files match your search" : "No files yet"}
          </p>
          {!search && <Link to="/upload" className="btn-primary mt-6 inline-flex">⬆️ Upload First File</Link>}
        </div>
      ) : (
        <FileTable files={filtered} onDeleted={id => setFiles(p => p.filter(f => f.id !== id))}/>
      )}
    </div>
  );
}
