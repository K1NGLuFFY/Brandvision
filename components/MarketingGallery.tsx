
import React from 'react';
import { GeneratedAsset } from '../types';
import { Skeleton } from './Loader';

interface MarketingGalleryProps {
  assets: GeneratedAsset[];
}

export const MarketingGallery: React.FC<MarketingGalleryProps> = ({ assets }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (assets.length === 0) return null;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 pb-12">
      {assets.map((asset) => (
        <div 
          key={asset.id} 
          className="group bg-[#18181b] rounded-xl overflow-hidden border border-white/5 flex flex-col md:flex-row h-full transition-all hover:border-emerald-500/30"
        >
          {/* Image Side */}
          <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto">
            {asset.loading ? (
              <Skeleton />
            ) : asset.error ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-zinc-900">
                <i className="fa-solid fa-circle-exclamation text-rose-500/50 text-2xl mb-2"></i>
                <p className="text-[10px] font-bold text-rose-400 uppercase tracking-tighter">{asset.error}</p>
              </div>
            ) : (
              <img 
                src={asset.imageUrl} 
                alt={asset.medium} 
                className="w-full h-full object-cover"
              />
            )}
            
            <div className="absolute top-3 left-3 px-2 py-1 bg-black/80 backdrop-blur-sm border border-white/10 rounded text-[9px] font-mono uppercase tracking-widest text-zinc-400">
              {asset.medium}
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full md:w-1/2 p-6 flex flex-col justify-between bg-zinc-900/50">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Social Variant</span>
                <button 
                  onClick={() => asset.imageUrl && window.open(asset.imageUrl, '_blank')}
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                </button>
              </div>

              {asset.loading ? (
                <div className="space-y-3">
                  <div className="h-3 w-full bg-white/5 rounded animate-pulse"></div>
                  <div className="h-3 w-3/4 bg-white/5 rounded animate-pulse"></div>
                  <div className="h-3 w-1/2 bg-white/5 rounded animate-pulse"></div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative group/copy">
                    <p className="text-sm text-zinc-300 italic leading-relaxed font-serif">
                      "{asset.caption}"
                    </p>
                    <button 
                      onClick={() => copyToClipboard(asset.caption || '')}
                      className="absolute -right-2 -top-2 opacity-0 group-hover/copy:opacity-100 p-2 bg-emerald-500 text-black rounded-lg transition-all"
                      title="Copy Caption"
                    >
                      <i className="fa-solid fa-copy text-[10px]"></i>
                    </button>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {asset.hashtags?.map(tag => (
                      <span key={tag} className="text-[10px] font-mono text-emerald-500/70">{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex gap-2">
              <a 
                href={asset.imageUrl} 
                download
                className="flex-1 py-2 bg-white text-black text-[11px] font-bold rounded-lg text-center hover:bg-zinc-200 transition-colors uppercase tracking-tight"
              >
                Download HQ
              </a>
              <button 
                onClick={() => copyToClipboard(`${asset.caption}\n\n${asset.hashtags?.join(' ')}`)}
                className="px-3 py-2 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
              >
                <i className="fa-solid fa-share-nodes text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
