
import { GoogleGenAI, Modality } from "@google/genai";

const MODEL_NAME = 'gemini-2.5-flash-image-preview';

interface EditImageResult {
  image: string | null;
  text: string | null;
}

export async function editImage(
  images: { base64Data: string; mimeType: string }[],
  prompt: string
): Promise<EditImageResult> {
  // Assume process.env.API_KEY is available
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imageParts = images.map(image => ({
    inlineData: {
      data: image.base64Data,
      mimeType: image.mimeType,
    },
  }));

  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [...imageParts, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let resultImage: string | null = null;
    let resultText: string | null = null;

    if (response?.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.text) {
          resultText = (resultText || "") + part.text;
        } else if (part.inlineData?.data) {
          resultImage = part.inlineData.data;
          // Typically we only expect one image back
          break; 
        }
      }
    }
    
    return { image: resultImage, text: resultText };

  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to generate image. Please check the console for details.");
  }
}
