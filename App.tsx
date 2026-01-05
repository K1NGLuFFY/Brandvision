
import React, { useState, useCallback } from 'react';
import { MarketingMedium, ProductState, GeneratedAsset } from './types';
import { generateMarketingVisual, editProductImage } from './services/geminiService';
import { ImageUploader } from './components/ImageUploader';
import { EditorPanel } from './components/EditorPanel';
import { MarketingGallery } from './components/MarketingGallery';

const MEDIUMS_LIST = [
  MarketingMedium.BILLBOARD,
  MarketingMedium.TSHIRT,
  MarketingMedium.MUG,
  MarketingMedium.IPHONE,
];

const App: React.FC = () => {
  const [state, setState] = useState<ProductState>({
    originalImage: null,
    editedImage: null,
    assets: [],
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleUpload = (base64: string) => {
    setState({
      originalImage: base64,
      editedImage: base64,
      assets: [],
    });
  };

  const runGeneration = useCallback(async (base64: string) => {
    setIsGenerating(true);
    const initialAssets: GeneratedAsset[] = MEDIUMS_LIST.map(medium => ({
      id: Math.random().toString(36).substring(7),
      medium,
      imageUrl: '',
      loading: true,
    }));
    setState(prev => ({ ...prev, assets: initialAssets }));

    const promises = initialAssets.map(async (asset) => {
      try {
        const response = await generateMarketingVisual(base64, asset.medium);
        setState(prev => ({
          ...prev,
          assets: prev.assets.map(a => a.id === asset.id ? { 
            ...a, 
            imageUrl: response.imageUrl, 
            caption: response.caption,
            hashtags: response.hashtags,
            loading: false 
          } : a)
        }));
      } catch (err) {
        setState(prev => ({
          ...prev,
          assets: prev.assets.map(a => a.id === asset.id ? { ...a, loading: false, error: 'Failed' } : a)
        }));
      }
    });

    await Promise.all(promises);
    setIsGenerating(false);
  }, []);

  const handleEdit = async (prompt: string) => {
    if (!state.editedImage) return;
    setIsEditing(true);
    try {
      const newImageUrl = await editProductImage(state.editedImage, prompt);
      setState(prev => ({ ...prev, editedImage: newImageUrl }));
      runGeneration(newImageUrl);
    } catch (err) {
      alert('Edit failed');
    } finally {
      setIsEditing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex overflow-hidden">
      {/* Sidebar - Control Center */}
      <aside className="w-[380px] border-r border-white/5 flex flex-col bg-[#09090b] z-20 overflow-y-auto">
        <div className="p-8 border-b border-white/5">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center">
              <i className="fa-solid fa-bolt text-black text-sm"></i>
            </div>
            <h1 className="text-sm font-black uppercase tracking-[0.2em] text-white">BrandVision <span className="text-emerald-500">PRO</span></h1>
          </div>
          <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest">v2.5 // Generative Engine</p>
        </div>

        <div className="p-8 space-y-10">
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Base Asset</h2>
              {state.editedImage && (
                <button 
                  onClick={() => setState({ originalImage: null, editedImage: null, assets: [] })}
                  className="text-[10px] text-zinc-600 hover:text-white transition-colors"
                >
                  RESET
                </button>
              )}
            </div>
            <ImageUploader onUpload={handleUpload} currentImage={state.editedImage} />
          </section>

          {state.editedImage && (
            <section className="space-y-6">
              <EditorPanel onEdit={handleEdit} isProcessing={isEditing} />
              
              {!isGenerating && state.assets.length === 0 && (
                <button
                  onClick={() => runGeneration(state.editedImage!)}
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black rounded-lg font-bold text-[11px] uppercase tracking-widest transition-all shadow-lg shadow-emerald-500/10"
                >
                  Start Lab Generation
                </button>
              )}
            </section>
          )}
        </div>
        
        <div className="mt-auto p-8 text-[10px] text-zinc-600 font-mono">
          <p>// SYSTEM READY</p>
          <p>// LATENCY: 124MS</p>
        </div>
      </aside>

      {/* Workspace */}
      <main className="flex-1 relative overflow-y-auto bg-gradient-to-tr from-[#09090b] to-[#121214]">
        <div className="max-w-6xl mx-auto px-12 py-12">
          <header className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-light tracking-tight text-white mb-2">Workspace</h2>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Engine Active // Monitoring outputs</p>
              </div>
            </div>
            {isGenerating && (
              <div className="flex items-center gap-4 bg-zinc-900 border border-white/5 px-4 py-2 rounded-lg">
                <div className="w-4 h-4 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Processing Assets</span>
              </div>
            )}
          </header>

          {!state.originalImage ? (
            <div className="h-[600px] flex flex-col items-center justify-center border border-white/5 bg-[#18181b]/30 rounded-3xl group">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full scale-150 group-hover:bg-emerald-500/40 transition-all duration-1000"></div>
                <i className="fa-solid fa-layer-group text-6xl text-zinc-800 relative z-10"></i>
              </div>
              <p className="text-zinc-500 font-mono text-[11px] uppercase tracking-[0.3em]">Initialize a product to begin</p>
            </div>
          ) : (
            <MarketingGallery assets={state.assets} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
