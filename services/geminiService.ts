import { GoogleGenAI } from "@google/genai";
import { PromptData, GeneratedImage, ImageResolution } from "../types";

// Helper to construct the structured prompt string based on the "Internal Documentation"
const constructPromptString = (data: PromptData): string => {
  return `
    ACT LIKE A SENIOR CREATIVE DIRECTOR. GENERATE AN IMAGE BASED ON THE FOLLOWING BRIEF:

    [CONTEXTO DEL PROYECTO]
    Cliente/Marca: ${data.context.client}
    Industria: ${data.context.industry}
    Público Objetivo: ${data.context.targetAudience}
    Estilo Visual: ${data.context.visualStyle}

    [OBJETIVO DE COMUNICACIÓN]
    Mensaje Principal: ${data.goal.message}
    Emoción a Provocar: ${data.goal.emotion}
    Acción Esperada: ${data.goal.action}

    [DIRECCIÓN CREATIVA]
    Elementos Clave: ${data.direction.elements}
    Composición: ${data.direction.composition}
    Iluminación/Ambiente: ${data.direction.lighting}

    [RESTRICCIONES ÉTICAS Y DE MARCA]
    Restricciones: ${data.ethics.restrictions}
    ${data.ethics.sensitiveContent ? "NOTA: Contenido sensible debe ser manejado con extrema precaución y seguridad." : ""}

    [INSTRUCCIÓN FINAL]
    Generar una imagen de alta fidelidad, fotorrealista o estilizada según el estilo visual definido, respetando la relación de aspecto solicitada.
  `.trim();
};

export const generateImageFromPrompt = async (data: PromptData): Promise<GeneratedImage> => {
  // 1. Initialize API
  // NOTE: process.env.API_KEY is injected by the environment.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // 2. Select Model
  // Internal Doc: "Upgrade to gemini-3-pro-image-preview if the user requests high-quality images"
  const modelName = data.useProModel ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';

  // 3. Construct Prompt
  const finalPrompt = constructPromptString(data);

  // 4. Configure Image Generation
  // Note: Only Pro model supports resolution (imageSize)
  const imageConfig: any = {
    aspectRatio: data.technical.aspectRatio,
  };

  if (data.useProModel) {
    imageConfig.imageSize = data.technical.resolution;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [{ text: finalPrompt }],
      },
      config: {
        imageConfig: imageConfig,
        // The doc mentions system prompt, but for image generation specifically via generateContent 
        // with these models, putting the directive in the text prompt part is often more effective 
        // or required depending on the specific model version's capabilities for system instructions on images.
        // However, we can add a system instruction if it's strictly text-to-image context. 
        // For simplicity and robustness with the Flash Image model, we embed the "System Persona" in the prompt text above.
      },
    });

    let imageUrl = "";
    
    // 5. Parse Response
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          imageUrl = `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!imageUrl) {
      throw new Error("No image data found in response. The model may have returned text only due to safety filters.");
    }

    return {
      id: crypto.randomUUID(),
      url: imageUrl,
      promptUsed: finalPrompt,
      timestamp: Date.now(),
      model: modelName,
      aspectRatio: data.technical.aspectRatio
    };

  } catch (error: any) {
    console.error("Gemini Image Gen Error:", error);
    throw new Error(error.message || "Failed to generate image.");
  }
};