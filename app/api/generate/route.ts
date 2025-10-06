import { NextResponse } from "next/server";

// NOTE: this file uses the @google/genai package's API shape from the sample you provided.
// Make sure you have installed the package and set GOOGLE_AI_KEY in .env.local.
// npm install @google/genai
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_AI_KEY || "" });

function stripDataPrefix(b64: string) {
  return b64.replace(/^data:image\/\w+;base64,/, "");
}

async function callGemini(modelImageB64: string, productImageB64: string) {
  // Build the prompt parts same as your sample
  const prompt = [
    {
      inlineData: {
        mimeType: "image/png",
        data: stripDataPrefix(modelImageB64),
      },
    },
    {
      inlineData: {
        mimeType: "image/png",
        data: stripDataPrefix(productImageB64),
      },
    },
    {
      text: "Take the first image of the person. Add the clothing from the second image onto the person in a realistic way. Keep the person's face and identity unchanged. Make the clothing follow the fabric folds and lighting so it looks naturally worn. Output a single image in PNG format.",
    },
  ];

  // Call the model
  const response: any = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: prompt,
  });

  // response.candidates[0].content.parts
  const candidate = response.candidates?.[0];
  if (!candidate) throw new Error("No candidate from Gemini");

  // find first inlineData part that contains image bytes
  for (const part of candidate.content.parts || []) {
    if (part.inlineData && part.inlineData.data) {
      // part.inlineData.data is base64 string
      const mime = part.inlineData.mimeType || "image/png";
      const base64 = part.inlineData.data;
      return `data:${mime};base64,${base64}`;
    }
  }

  // Fallback: if text contains an encoded image or URL, return it
  for (const part of candidate.content.parts || []) {
    if (part.text) {
      // If the model returned a data URI in text, try to return it
      const match = part.text.match(/data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+/);
      if (match) return match[0];
    }
  }

  throw new Error("No image returned by Gemini");
}

export async function POST(request: Request) {
  try {
    const { modelImage, productImage } = await request.json();

    if (!modelImage || !productImage) {
      return NextResponse.json({ error: "Both modelImage and productImage are required" }, { status: 400 });
    }

    const generatedDataUri = await callGemini(modelImage, productImage);

    return NextResponse.json({ success: true, generatedImage: generatedDataUri }, { status: 200 });
  } catch (err: any) {
    console.error("/api/generate error:", err?.message || err);
    return NextResponse.json({ error: err?.message || "Failed to generate image" }, { status: 500 });
  }
}

export const GET = async () => {
  return NextResponse.json({ message: "generate API OK" }, { status: 200 });
};
