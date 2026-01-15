import React, { useState } from 'react';
import { 
  PromptData, 
  AspectRatio, 
  ImageResolution, 
  ProjectContext, 
  CommunicationGoal, 
  CreativeDirection, 
  TechnicalSpecs, 
  EthicsConstraints 
} from '../types';
import { 
  ChevronDown, 
  ChevronUp, 
  Info, 
  AlertTriangle, 
  Wand2, 
  Layers, 
  Target, 
  Palette, 
  Settings, 
  Shield 
} from 'lucide-react';

interface PromptBuilderProps {
  onGenerate: (data: PromptData) => void;
  isGenerating: boolean;
}

const AccordionItem: React.FC<{
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  description?: string;
}> = ({ title, icon, isOpen, onToggle, children, description }) => (
  <div className="border border-slate-700 rounded-lg mb-4 bg-slate-800/50 overflow-hidden transition-all duration-200">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-800 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className="text-indigo-400">{icon}</div>
        <div>
          <h3 className="font-semibold text-slate-200">{title}</h3>
          {description && <p className="text-xs text-slate-500">{description}</p>}
        </div>
      </div>
      {isOpen ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
    </button>
    {isOpen && (
      <div className="p-4 border-t border-slate-700 bg-slate-900/30">
        {children}
      </div>
    )}
  </div>
);

const PromptBuilder: React.FC<PromptBuilderProps> = ({ onGenerate, isGenerating }) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    context: true,
    goal: false,
    creative: false,
    technical: false,
    ethics: false
  });

  const toggleSection = (key: string) => {
    setOpenSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const [context, setContext] = useState<ProjectContext>({
    client: '',
    industry: '',
    targetAudience: '',
    visualStyle: ''
  });

  const [goal, setGoal] = useState<CommunicationGoal>({
    message: '',
    emotion: '',
    action: ''
  });

  const [direction, setDirection] = useState<CreativeDirection>({
    elements: '',
    composition: '',
    lighting: ''
  });

  const [technical, setTechnical] = useState<TechnicalSpecs>({
    aspectRatio: AspectRatio.Square,
    resolution: ImageResolution.Res1K,
    format: 'Digital Art'
  });

  const [ethics, setEthics] = useState<EthicsConstraints>({
    restrictions: 'Ninguna',
    sensitiveContent: false
  });

  const [useProModel, setUseProModel] = useState(false);

  const handleSubmit = () => {
    onGenerate({
      context,
      goal,
      direction,
      technical,
      ethics,
      useProModel
    });
  };

  const InputField = ({ label, value, onChange, placeholder, area = false }: any) => (
    <div className="mb-3">
      <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">{label}</label>
      {area ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-slate-200 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none h-24 resize-none"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-slate-200 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
      )}
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto pr-2 pb-20">
        
        {/* Header Note */}
        <div className="bg-blue-900/20 border border-blue-800 rounded-lg p-3 mb-6 flex gap-3 items-start">
          <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <p className="text-xs text-blue-200">
            <strong>Prompt Maestro:</strong> Complete los bloques dinámicos para guiar a la IA. La calidad del output depende de la claridad del brief.
          </p>
        </div>

        {/* 1. Contexto del Proyecto */}
        <AccordionItem 
          title="Contexto del Proyecto" 
          icon={<Layers className="w-5 h-5" />}
          isOpen={openSections.context}
          onToggle={() => toggleSection('context')}
          description="Cliente, industria y estilo base."
        >
          <InputField label="Cliente / Marca" value={context.client} onChange={(v: string) => setContext({...context, client: v})} placeholder="Ej. Startup de Tecnología, Nike, Café local..." />
          <InputField label="Industria" value={context.industry} onChange={(v: string) => setContext({...context, industry: v})} placeholder="Ej. Moda, Finanzas, Salud..." />
          <InputField label="Público Objetivo" value={context.targetAudience} onChange={(v: string) => setContext({...context, targetAudience: v})} placeholder="Ej. Gen Z, Ejecutivos, Familias..." />
          <InputField label="Estilo Visual Aprobado" value={context.visualStyle} onChange={(v: string) => setContext({...context, visualStyle: v})} placeholder="Ej. Minimalista, Cyberpunk, Acuarela..." />
        </AccordionItem>

        {/* 2. Objetivo de Comunicación */}
        <AccordionItem 
          title="Objetivo de Comunicación" 
          icon={<Target className="w-5 h-5" />}
          isOpen={openSections.goal}
          onToggle={() => toggleSection('goal')}
          description="Mensaje, emoción y acción."
        >
          <InputField label="Mensaje Principal" value={goal.message} onChange={(v: string) => setGoal({...goal, message: v})} placeholder="Qué debe comunicar la imagen..." area />
          <InputField label="Emoción a Provocar" value={goal.emotion} onChange={(v: string) => setGoal({...goal, emotion: v})} placeholder="Ej. Confianza, Urgencia, Alegría..." />
          <InputField label="Acción Esperada" value={goal.action} onChange={(v: string) => setGoal({...goal, action: v})} placeholder="Ej. Clic en anuncio, Reflexión..." />
        </AccordionItem>

        {/* 3. Dirección Creativa */}
        <AccordionItem 
          title="Dirección Creativa" 
          icon={<Palette className="w-5 h-5" />}
          isOpen={openSections.creative}
          onToggle={() => toggleSection('creative')}
          description="Composición y elementos visuales."
        >
          <InputField label="Elementos Clave" value={direction.elements} onChange={(v: string) => setDirection({...direction, elements: v})} placeholder="Objetos, personas o escenarios específicos..." area />
          <InputField label="Composición" value={direction.composition} onChange={(v: string) => setDirection({...direction, composition: v})} placeholder="Ej. Regla de tercios, central, primer plano..." />
          <InputField label="Iluminación / Ambiente" value={direction.lighting} onChange={(v: string) => setDirection({...direction, lighting: v})} placeholder="Ej. Luz natural suave, neón oscuro..." />
        </AccordionItem>

        {/* 4. Requisitos Técnicos */}
        <AccordionItem 
          title="Requisitos Técnicos" 
          icon={<Settings className="w-5 h-5" />}
          isOpen={openSections.technical}
          onToggle={() => toggleSection('technical')}
          description="Formato y calidad."
        >
          <div className="grid grid-cols-2 gap-4 mb-3">
             <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">ASPECT RATIO</label>
              <select 
                value={technical.aspectRatio}
                onChange={(e) => setTechnical({...technical, aspectRatio: e.target.value as AspectRatio})}
                className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-slate-200"
              >
                {Object.values(AspectRatio).map(ratio => (
                  <option key={ratio} value={ratio}>{ratio}</option>
                ))}
              </select>
             </div>
             {useProModel && (
               <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">RESOLUCIÓN (PRO)</label>
                <select 
                  value={technical.resolution}
                  onChange={(e) => setTechnical({...technical, resolution: e.target.value as ImageResolution})}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-slate-200"
                >
                  {Object.values(ImageResolution).map(res => (
                    <option key={res} value={res}>{res}</option>
                  ))}
                </select>
               </div>
             )}
          </div>
          
          <div className="flex items-center gap-2 mt-4 p-3 bg-slate-900 rounded border border-slate-700">
             <input 
              type="checkbox" 
              id="usePro" 
              checked={useProModel} 
              onChange={(e) => setUseProModel(e.target.checked)}
              className="w-4 h-4 rounded border-slate-600 text-indigo-600 focus:ring-indigo-500 bg-slate-800"
             />
             <label htmlFor="usePro" className="text-sm text-slate-200 cursor-pointer flex-1">
               Usar Modelo Pro (Gemini 3 Pro Image)
               <span className="block text-xs text-slate-500">Mejor calidad y control de resolución. Más lento.</span>
             </label>
             <span className="text-xs bg-indigo-900 text-indigo-200 px-1.5 py-0.5 rounded">HD</span>
          </div>
        </AccordionItem>

        {/* 5. Ética y Seguridad */}
        <AccordionItem 
          title="Restricciones Éticas" 
          icon={<Shield className="w-5 h-5" />}
          isOpen={openSections.ethics}
          onToggle={() => toggleSection('ethics')}
          description="Seguridad de marca y compliance."
        >
          <InputField label="Restricciones Específicas" value={ethics.restrictions} onChange={(v: string) => setEthics({...ethics, restrictions: v})} placeholder="Ej. No usar rostros reales, evitar color rojo..." />
          <div className="flex items-center gap-2 mt-2">
             <input 
               type="checkbox" 
               id="sensitive" 
               checked={ethics.sensitiveContent} 
               onChange={(e) => setEthics({...ethics, sensitiveContent: e.target.checked})}
               className="w-4 h-4 rounded border-slate-600 text-red-500 focus:ring-red-500 bg-slate-800"
             />
             <label htmlFor="sensitive" className="text-sm text-slate-300 cursor-pointer">
               Contiene temas sensibles (Aplica filtro estricto)
             </label>
          </div>
        </AccordionItem>

      </div>

      {/* Sticky Generate Button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-slate-900/90 backdrop-blur border-t border-slate-700 z-10">
        <button
          onClick={handleSubmit}
          disabled={isGenerating}
          className={`w-full py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-bold text-white transition-all shadow-lg ${
            isGenerating 
              ? 'bg-slate-700 cursor-not-allowed opacity-75' 
              : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-indigo-500/20'
          }`}
        >
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              GENERANDO...
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              GENERAR IMAGEN
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PromptBuilder;