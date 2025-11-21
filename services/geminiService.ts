import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a single wallpaper image based on the prompt.
 * We use gemini-2.5-flash-image for efficient generation as per guidelines.
 */
export const generateSingleWallpaper = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `Mobile phone wallpaper, aspect ratio 9:16, vertical, high quality, aesthetic, ${prompt}`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "9:16", // Enforce 9:16 vertical ratio
        },
      },
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error("No candidates returned from Gemini API");
    }

    const content = response.candidates[0].content;
    if (!content.parts) {
      throw new Error("No content parts returned");
    }

    // Iterate to find the inlineData (image)
    for (const part of content.parts) {
      if (part.inlineData && part.inlineData.data) {
        const base64Data = part.inlineData.data;
        // Construct the data URL
        return `data:image/png;base64,${base64Data}`;
      }
    }

    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating wallpaper:", error);
    throw error;
  }
};
