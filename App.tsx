import React, { useState } from 'react';
import PromptBuilder from './components/PromptBuilder';
import ImageResult from './components/ImageResult';
import { PromptData, GeneratedImage } from './types';
import { generateImageFromPrompt } from './services/geminiService';
import { Terminal, Sparkles, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (data: PromptData) => {
    // Basic validation
    if (!data.context.client && !data.goal.message) {
      setError("Por favor, complete al menos el Contexto del Proyecto y el Objetivo de Comunicación.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    try {
      const result = await generateImageFromPrompt(data);
      setCurrentImage(result);
    } catch (err: any) {
      setError(err.message || "Ocurrió un error inesperado al generar la imagen.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClearError = () => setError(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col font-sans selection:bg-indigo-500/30">
      
      {/* Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight text-white leading-none">Prompt Maestro</h1>
            <p className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">Generador AI Corporativo</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
            <Terminal className="w-3 h-3" />
            <span>v1.0.0</span>
          </div>
          <a href="#" className="text-slate-400 hover:text-white transition-colors" title="Documentación">
            <BookOpen className="w-5 h-5" />
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1600px] mx-auto w-full p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-64px)] overflow-hidden">
        
        {/* Left Panel: Controls */}
        <section className="lg:col-span-4 xl:col-span-3 flex flex-col h-full bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden shadow-xl relative">
          <div className="p-4 border-b border-slate-800 bg-slate-900/80">
            <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-wide">Configuración de Prompt</h2>
          </div>
          <div className="flex-1 overflow-hidden relative">
             <PromptBuilder onGenerate={handleGenerate} isGenerating={isGenerating} />
          </div>
        </section>

        {/* Right Panel: Preview/Result */}
        <section className="lg:col-span-8 xl:col-span-9 h-full flex flex-col">
          <div className="flex-1 bg-slate-900/50 rounded-xl border border-slate-800 p-6 shadow-xl relative overflow-hidden flex flex-col">
             <ImageResult 
               image={currentImage} 
               error={error} 
               onClear={handleClearError} 
             />
          </div>
        </section>

      </main>

    </div>
  );
};

export default App;