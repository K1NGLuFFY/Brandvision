
import React, { useState } from 'react';

interface EditorPanelProps {
  onEdit: (prompt: string) => Promise<void>;
  isProcessing: boolean;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({ onEdit, isProcessing }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onEdit(prompt);
      setPrompt('');
    }
  };

  return (
    <div className="bg-zinc-900/80 border border-white/5 p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <i className="fa-solid fa-terminal text-emerald-500 text-[10px]"></i>
        <h3 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Image Lab</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isProcessing}
            placeholder="Enter modification command..."
            className="w-full bg-black/40 border border-white/5 rounded-lg p-4 text-[13px] text-zinc-300 placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all min-h-[120px] resize-none font-mono"
          />
        </div>
        
        <button
          type="submit"
          disabled={isProcessing || !prompt.trim()}
          className="w-full py-3 px-4 bg-zinc-100 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed text-black rounded-lg font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <>
              <div className="w-3 h-3 border-2 border-zinc-500 border-t-black rounded-full animate-spin"></div>
              <span>Recalculating</span>
            </>
          ) : (
            <span>Apply Command</span>
          )}
        </button>
      </form>
    </div>
  );
};
