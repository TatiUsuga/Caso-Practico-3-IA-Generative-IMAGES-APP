import React from 'react';
import { GeneratedImage } from '../types';
import { Download, Copy, Maximize2, XCircle } from 'lucide-react';

interface ImageResultProps {
  image: GeneratedImage | null;
  error: string | null;
  onClear: () => void;
}

const ImageResult: React.FC<ImageResultProps> = ({ image, error, onClear }) => {
  if (error) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400">
        <XCircle className="w-16 h-16 text-red-500 mb-4 opacity-80" />
        <h3 className="text-xl font-semibold text-slate-200 mb-2">Error en Generación</h3>
        <p className="max-w-md">{error}</p>
        <button onClick={onClear} className="mt-6 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-sm transition-colors">
          Intentar de nuevo
        </button>
      </div>
    );
  }

  if (!image) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500 border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/30">
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
          <Maximize2 className="w-8 h-8 opacity-50" />
        </div>
        <h3 className="text-lg font-medium text-slate-300 mb-2">Vista Previa del Resultado</h3>
        <p className="max-w-xs text-sm">
          Complete los bloques del Prompt Maestro a la izquierda y presione "Generar" para ver la magia.
        </p>
      </div>
    );
  }

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `prompt-maestro-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(image.promptUsed);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Image Container */}
      <div className="flex-1 flex items-center justify-center bg-black/40 rounded-xl border border-slate-700 overflow-hidden relative group">
        <img 
          src={image.url} 
          alt="Generated AI Art" 
          className="max-h-full max-w-full object-contain shadow-2xl"
        />
        
        {/* Overlay Actions */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handleDownload}
            className="p-2 bg-black/60 backdrop-blur text-white rounded hover:bg-black/80 transition"
            title="Descargar PNG"
          >
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Info Panel */}
      <div className="mt-4 bg-slate-800 rounded-xl p-4 border border-slate-700 shrink-0">
        <div className="flex items-center justify-between mb-3">
           <div className="flex items-center gap-2">
             <span className="text-xs font-mono text-indigo-400 bg-indigo-900/30 px-2 py-1 rounded">
               {image.model}
             </span>
             <span className="text-xs font-mono text-slate-400 bg-slate-700/50 px-2 py-1 rounded">
               {image.aspectRatio}
             </span>
           </div>
           <button 
             onClick={handleCopyPrompt}
             className="text-xs flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
           >
             <Copy className="w-3 h-3" /> Copiar Prompt
           </button>
        </div>
        
        <div className="bg-slate-900 rounded p-3 overflow-y-auto max-h-32 text-xs text-slate-400 font-mono leading-relaxed border border-slate-800">
          {image.promptUsed}
        </div>
      </div>
    </div>
  );
};

export default ImageResult;