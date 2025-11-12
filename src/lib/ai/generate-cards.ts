import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// Validation schema for generated cards
const GeneratedCardsSchema = z.object({
  cards: z.array(
    z.object({
      front: z.string(),
      back: z.string(),
    })
  ),
});

/**
 * Generate flashcards using Google Gemini AI (Free tier)
 * 
 * @param topic - The main topic/title for the flashcards
 * @param description - Optional additional context
 * @param count - Number of cards to generate (default: 10)
 * @returns Array of generated flashcards
 */
export async function generateFlashcards(
  topic: string,
  description: string | undefined,
  count: number = 10
): Promise<Array<{ front: string; back: string }>> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  // Use Gemini 1.5 Flash with version number
  const model = genAI.getGenerativeModel({
    model: "models/gemini-1.5-flash-001",
    generationConfig: {
      temperature: 0.7,
    },
  });

  const prompt = `Generate ${count} educational flashcards about "${topic}".
${description ? `Additional context: ${description}` : ""}

Requirements:
- Create clear, concise questions for the front of each card
- Provide accurate, helpful answers for the back of each card
- Vary the question types (definitions, concepts, examples, applications, facts)
- Make them educational and progressive in difficulty (start easier, get harder)
- Ensure accuracy and educational value
- Keep questions and answers focused and not too lengthy

Return ONLY valid JSON in this exact format (no markdown, no additional text):
{
  "cards": [
    {"front": "question or prompt here", "back": "answer or explanation here"},
    {"front": "question or prompt here", "back": "answer or explanation here"}
  ]
}

Generate exactly ${count} cards.`;

  try {
    console.log("📡 Sending request to Gemini AI...");
    const result = await model.generateContent(prompt);
    console.log("✓ Received response from Gemini");
    
    const content = result.response.text();
    console.log("Raw AI response length:", content.length);
    console.log("First 200 chars:", content.substring(0, 200));

    // Parse and validate the response
    console.log("🔍 Parsing JSON response...");
    const jsonData = JSON.parse(content);
    console.log("✓ JSON parsed successfully");
    
    const parsed = GeneratedCardsSchema.parse(jsonData);
    console.log(`✓ Validated: ${parsed.cards.length} cards received`);

    // Ensure we got the right number of cards
    if (parsed.cards.length < count) {
      console.warn(`⚠️ AI generated ${parsed.cards.length} cards instead of ${count}`);
    }

    return parsed.cards.slice(0, count); // Return exactly the requested count
  } catch (error) {
    console.error("❌ Gemini AI error:", error);
    if (error instanceof Error) {
      console.error("Error details:", {
        message: error.message,
        name: error.name,
        stack: error.stack,
      });
      throw new Error(`Failed to generate cards: ${error.message}`);
    }
    throw new Error("Failed to generate cards with AI");
  }
}

/**
 * Test function to verify AI integration
 */
export async function testAIConnection(): Promise<boolean> {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return false;
    }
    
    const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash-001" });
    const result = await model.generateContent("Say 'OK' if you're working");
    return !!result.response.text();
  } catch {
    return false;
  }
}

