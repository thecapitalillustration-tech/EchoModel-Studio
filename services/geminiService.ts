import { GoogleGenAI, Modality } from "@google/genai";
import type { ModelGenerationParams } from "../types";

// The API key must be obtained exclusively from the environment variable `process.env.API_KEY`.
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a realistic human model avatar based on descriptive parameters.
 */
export const generateModelAvatar = async (params: ModelGenerationParams): Promise<string> => {
  const ai = getAI();
  const prompt = `Generate a photorealistic, high-fashion, full-torso portrait of a model with the following characteristics:
- Gender: ${params.gender}
- Ethnicity: ${params.ethnicity}
- Age: around ${params.age} years old
- Expression: ${params.expression}
- Hair Style: ${params.hairStyle}
- Makeup: ${params.makeupStyle}
The background should be a neutral gray studio backdrop. The lighting should be soft and flattering. The model should be looking directly at the camera. Focus on creating a high-quality, professional headshot suitable for a model portfolio.`;

  const response = await ai.models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt,
    config: {
      numberOfImages: 1,
      outputMimeType: 'image/png',
      aspectRatio: '3:4',
    },
  });

  if (!response.generatedImages || response.generatedImages.length === 0) {
    throw new Error('Image generation failed, no images were returned.');
  }

  return response.generatedImages[0].image.imageBytes;
};

/**
 * Generates a product photoshoot image by combining a model and a product.
 */
export const generateProductShoot = async (
  modelAvatarBase64: string,
  productImageBase64: string,
  productCategory: string
): Promise<string[]> => {
  const ai = getAI();
  
  const prompts = [
    `Create a professional product photoshoot. The model, whose portrait is provided, is wearing or holding the product, which is a "${productCategory}". Place them in a clean, minimalist studio setting that complements the product. The final image should look like a high-end advertisement.`,
    `Generate a lifestyle product shot. The model from the image is using the "${productCategory}" in a natural, everyday environment. The scene should be bright and appealing. For example, if it's clothing, show the model wearing it on a stylish city street. If it's a gadget, show them using it at a modern cafe.`,
    `Produce an e-commerce product image for an online store. The model is wearing/presenting the "${productCategory}" against a pure white background. The lighting should be even, highlighting the product details clearly.`,
    `Create a dynamic and energetic shot. The model is interacting with the "${productCategory}" in a way that suggests movement and excitement. Use a vibrant, abstract background. The focus should be on creating a visually striking image for social media marketing.`
  ];

  const generatedImages: string[] = [];

  const imageGenerationPromises = prompts.map(prompt => 
    ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: modelAvatarBase64, mimeType: 'image/png' } },
          { inlineData: { data: productImageBase64, mimeType: 'image/png' } },
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    })
  );
  
  const responses = await Promise.all(imageGenerationPromises);

  for (const response of responses) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          generatedImages.push(part.inlineData.data);
        }
      }
  }

  if(generatedImages.length === 0) {
    throw new Error('Product shoot generation failed.');
  }

  return generatedImages;
};
