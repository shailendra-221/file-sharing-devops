import axios from "axios";

const api = axios.create({ baseURL: "/api", timeout: 60000 });

export const uploadFile   = (file, onProgress) => {
  const fd = new FormData();
  fd.append("file", file);
  return api.post("/files/upload", fd, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: e => onProgress && e.total && onProgress(Math.round(e.loaded*100/e.total))
  });
};

export const getAllFiles   = ()     => api.get("/files");
export const getFileById  = id     => api.get(`/files/${id}`);
export const getFileMeta  = code   => api.get(`/files/meta/${code}`);
export const downloadFile = code   => api.get(`/files/download/${code}`, { responseType:"blob" });
export const deleteFile   = id     => api.delete(`/files/${id}`);

// Helpers
export const formatBytes = b => {
  if (!b) return "0 B";
  const k = 1024, s = ["B","KB","MB","GB"], i = Math.floor(Math.log(b)/Math.log(k));
  return `${(b/Math.pow(k,i)).toFixed(2)} ${s[i]}`;
};

export const formatDate = d =>
  d ? new Date(d).toLocaleString("en-IN",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}) : "—";

export const getShareLink = code => `${window.location.origin}/share/${code}`;

export const fileIcon = type => {
  if (!type) return "📄";
  if (type.includes("image"))  return "🖼️";
  if (type.includes("pdf"))    return "📕";
  if (type.includes("video"))  return "🎬";
  if (type.includes("audio"))  return "🎵";
  if (type.includes("zip")||type.includes("compressed")) return "📦";
  if (type.includes("text"))   return "📝";
  return "📄";
};
