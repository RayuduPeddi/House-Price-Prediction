import { GoogleGenAI, Type } from "@google/genai";
import { HouseInputs, PredictionResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function predictHousePrice(inputs: HouseInputs): Promise<PredictionResult> {
  const prompt = `
    Predict the house price for a property in India with the following details:
    Location: ${inputs.location} (Lat: ${inputs.latitude}, Long: ${inputs.longitude})
    Area: ${inputs.areaSqft} sq ft
    Bedrooms: ${inputs.bedrooms}, Bathrooms: ${inputs.bathrooms}
    Age of House: ${inputs.ageOfHouse} years
    Distance to City Center: ${inputs.distanceToCityCenter} km
    Distance to Metro: ${inputs.distanceToMetro} km
    Distance to School: ${inputs.distanceToSchool} km
    Distance to Hospital: ${inputs.distanceToHospital} km
    Parking: ${inputs.parking ? 'Yes' : 'No'}
    Property Type: ${inputs.propertyType}

    Provide a realistic prediction based on current market trends in India (prices in INR).
    Return the result in JSON format.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          predictedPrice: { type: Type.NUMBER },
          priceRange: {
            type: Type.OBJECT,
            properties: {
              min: { type: Type.NUMBER },
              max: { type: Type.NUMBER }
            },
            required: ["min", "max"]
          },
          priceCategory: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
          keyFactors: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          confidenceScore: { type: Type.NUMBER },
          locationDemandScore: { type: Type.NUMBER },
          insights: { type: Type.STRING }
        },
        required: ["predictedPrice", "priceRange", "priceCategory", "keyFactors", "confidenceScore", "locationDemandScore", "insights"]
      }
    }
  });

  return JSON.parse(response.text);
}
