
import React, { useCallback } from 'react';

interface ImageUploaderProps {
  onUpload: (base64: string) => void;
  currentImage: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onUpload, currentImage }) => {
  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [onUpload]);

  return (
    <div className="relative">
      {!currentImage ? (
        <label className="flex flex-col items-center justify-center w-full h-48 border border-white/5 bg-zinc-900/50 rounded-xl cursor-pointer hover:bg-zinc-800 transition-all group">
          <div className="flex flex-col items-center justify-center p-6 text-center">
            <i className="fa-solid fa-plus text-zinc-700 text-xl mb-3 group-hover:text-emerald-500 transition-colors"></i>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Import Asset</p>
          </div>
          <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
        </label>
      ) : (
        <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl group">
          <img src={currentImage} alt="Reference" className="w-full h-auto object-cover max-h-64" />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
            <label className="cursor-pointer bg-white text-black px-4 py-2 rounded font-bold text-[10px] uppercase tracking-tighter hover:bg-zinc-200 transition-colors">
              Update Source
              <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            </label>
          </div>
        </div>
      )}
    </div>
  );
};
