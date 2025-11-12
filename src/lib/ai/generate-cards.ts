import OpenAI from "openai";
import { z } from "zod";

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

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
 * Generate flashcards using OpenAI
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
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured");
  }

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
    console.log("📡 Sending request to OpenAI...");
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a helpful educational assistant that generates flashcards. Always respond with valid JSON only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    console.log("✓ Received response from OpenAI");
    
    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No content received from OpenAI");
    }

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
    console.error("❌ OpenAI error:", error);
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
    if (!process.env.OPENAI_API_KEY) {
      return false;
    }
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: "Say 'OK' if you're working" }],
      max_tokens: 10,
    });

    return !!completion.choices[0]?.message?.content;
  } catch {
    return false;
  }
}

