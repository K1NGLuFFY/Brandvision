
import { GoogleGenAI } from "@google/genai";

const MODEL_NAME = 'gemini-2.5-flash-image';

export const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export interface VisualResponse {
  imageUrl: string;
  caption: string;
  hashtags: string[];
}

export const generateMarketingVisual = async (
  base64Image: string,
  medium: string
): Promise<VisualResponse> => {
  const ai = getGeminiClient();
  
  const prompt = `Task: Create a professional marketing mockup.
  1. Image: Place the product from the attached image into a high-quality ${medium} setting. Maintain 100% visual consistency for the product's label, logo, and shape.
  2. Copy: Write a short, punchy social media caption (max 15 words) and provide 3 relevant hashtags.
  
  Return both the image and the text description clearly.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/png',
            data: base64Image.split(',')[1],
          },
        },
        { text: prompt },
      ],
    },
  });

  let imageUrl = '';
  let textContent = '';

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
    } else if (part.text) {
      textContent += part.text;
    }
  }

  if (!imageUrl) throw new Error('No image was generated');

  // Basic parsing for caption/hashtags from the generated text
  const lines = textContent.split('\n').filter(l => l.trim());
  const hashtags = textContent.match(/#\w+/g) || [];
  const caption = lines.find(l => !l.startsWith('#') && l.length > 5) || `Elevate your brand with our ${medium} collection.`;

  return {
    imageUrl,
    caption: caption.replace(/^Caption: /i, '').trim(),
    hashtags: hashtags.map(h => h.trim())
  };
};

export const editProductImage = async (
  base64Image: string,
  editPrompt: string
): Promise<string> => {
  const ai = getGeminiClient();
  
  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/png',
            data: base64Image.split(',')[1],
          },
        },
        { text: `Precisely edit this product image: ${editPrompt}. Retain core brand identifiers while applying the changes.` },
      ],
    },
  });

  const imagePart = response.candidates?.[0]?.content?.parts.find(part => part.inlineData);
  if (!imagePart || !imagePart.inlineData) {
    throw new Error('No image was generated');
  }

  return `data:image/png;base64,${imagePart.inlineData.data}`;
};
