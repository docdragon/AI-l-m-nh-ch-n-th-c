import { GoogleGenAI, Modality } from "@google/genai";
import { EditResult } from '../types';

const MODEL_NAME = 'gemini-2.5-flash-image-preview';

const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string, mimeType: string } }> => {
  const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        // Fallback for ArrayBuffer
        try {
            const arrayBuffer = reader.result as ArrayBuffer;
            const bytes = new Uint8Array(arrayBuffer);
            let binary = '';
            for (let i = 0; i < bytes.byteLength; i++) {
                binary += String.fromCharCode(bytes[i]);
            }
            resolve(window.btoa(binary));
        } catch(e) {
            reject(new Error("Failed to convert file to base64."));
        }
      }
    };
    reader.onerror = () => {
        reject(new Error("Failed to read the file."));
    };
    reader.readAsDataURL(file);
  });
  const base64EncodedData = await base64EncodedDataPromise;
  return {
    inlineData: {
      data: base64EncodedData,
      mimeType: file.type,
    },
  };
};

export const editImage = async (imageFile: File, prompt: string): Promise<EditResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = await fileToGenerativePart(imageFile);
  const textPart = { text: prompt };

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    if (response.promptFeedback?.blockReason) {
      throw new Error(`Request was blocked: ${response.promptFeedback.blockReason}. Please adjust your prompt or image.`);
    }

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error("No valid response from the API. The request might have been blocked due to safety concerns.");
    }

    const candidate = response.candidates[0];

    if (candidate.finishReason && candidate.finishReason !== 'STOP') {
        throw new Error(`Image generation stopped. Reason: ${candidate.finishReason}.`);
    }

    if (!candidate.content || !candidate.content.parts || candidate.content.parts.length === 0) {
        throw new Error("API response is missing content. This might be due to safety filters or an inability to process the request.");
    }

    const parts = candidate.content.parts;
    let imageUrl = '';
    let text = '';

    for (const part of parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        const mimeType: string = part.inlineData.mimeType;
        imageUrl = `data:${mimeType};base64,${base64ImageBytes}`;
      } else if (part.text) {
        text = part.text;
      }
    }

    if (!imageUrl) {
      throw new Error("API did not return an image, even though the request was successful. The model may have been unable to perform the edit. Please try a different prompt.");
    }
    
    return { imageUrl, text };

  } catch (error) {
    console.error("Gemini API call failed:", error);
    if (error instanceof Error) {
      throw error; // Re-throw the original error to preserve the specific message
    }
    throw new Error("An unexpected error occurred while communicating with the AI model.");
  }
};
