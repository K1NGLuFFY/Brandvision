
import React from 'react';

export const Loader: React.FC<{ message?: string }> = ({ message = "Processing..." }) => (
  <div className="flex flex-col items-center justify-center p-8 space-y-4">
    <div className="relative w-16 h-16">
      <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
      <div className="absolute inset-0 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
    <p className="text-slate-400 text-sm font-medium animate-pulse">{message}</p>
  </div>
);

export const Skeleton: React.FC = () => (
  <div className="w-full aspect-square bg-slate-800 rounded-2xl animate-pulse flex items-center justify-center">
    <i className="fa-solid fa-image text-slate-700 text-4xl"></i>
  </div>
);
