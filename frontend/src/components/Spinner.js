import React from "react";
export default function Spinner({ size="md", text="" }) {
  const s = { sm:"w-4 h-4", md:"w-8 h-8", lg:"w-12 h-12" }[size];
  return (
    <div className="flex flex-col items-center gap-3">
      <div className={`${s} border-4 border-dark-600 border-t-brand-400 rounded-full animate-spin`}/>
      {text && <p className="text-gray-400 text-sm">{text}</p>}
    </div>
  );
}
