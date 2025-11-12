'use server';

import { auth } from "@clerk/nextjs/server";
import { generateFlashcards } from "@/lib/ai/generate-cards";
import { createCard, getDeckByIdAndUserId, updateDeck } from "@/db/queries";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const generateCardsSchema = z.object({
  deckId: z.number(),
  count: z.number().min(5, "Minimum 5 cards").max(50, "Maximum 50 cards"),
});

export type GenerateCardsInput = z.infer<typeof generateCardsSchema>;

/**
 * Generate flashcards for a deck using AI
 * 
 * @param deckId - The deck to generate cards for
 * @param count - Number of cards to generate (5-50)
 * @returns Success status and count of generated cards
 */
export async function generateCardsForDeckAction(
  deckId: number,
  count: number = 10
) {
  console.log(`🤖 AI Generation started for deck ${deckId}, count: ${count}`);
  
  try {
    // Validate input
    const validated = generateCardsSchema.parse({ deckId, count });
    console.log("✓ Input validated");

    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      console.error("❌ No userId found");
      return { success: false, error: "Unauthorized" };
    }
    console.log(`✓ User authenticated: ${userId}`);

    // Check if AI is configured
    if (!process.env.GEMINI_API_KEY) {
      console.error("❌ GEMINI_API_KEY not found in environment");
      return {
        success: false,
        error: "AI is not configured. Please add GEMINI_API_KEY to your environment variables.",
      };
    }
    console.log("✓ AI key configured");

    // Verify deck ownership
    const deck = await getDeckByIdAndUserId(validated.deckId, userId);
    if (!deck) {
      console.error(`❌ Deck ${deckId} not found for user ${userId}`);
      return { success: false, error: "Deck not found or unauthorized" };
    }
    console.log(`✓ Deck found: "${deck.title}"`);

    // Generate cards with AI
    console.log("🎯 Calling AI to generate cards...");
    const generatedCards = await generateFlashcards(
      deck.title,
      deck.description || undefined,
      validated.count
    );
    console.log(`✓ AI generated ${generatedCards.length} cards`);

    // Create all cards in database
    console.log("💾 Saving cards to database...");
    const createdCards = [];
    for (let i = 0; i < generatedCards.length; i++) {
      const card = generatedCards[i];
      console.log(`  Creating card ${i + 1}/${generatedCards.length}...`);
      const created = await createCard({
        deckId: validated.deckId,
        front: card.front,
        back: card.back,
      });
      console.log(`  ✓ Card ${i + 1} created with ID: ${created.id}`);
      createdCards.push(created);
    }
    console.log(`✓ All ${createdCards.length} cards saved to database`);

    // Update deck timestamp
    await updateDeck(validated.deckId, {});
    console.log("✓ Deck timestamp updated");

    // Revalidate the deck page
    revalidatePath(`/decks/${validated.deckId}`);
    console.log("✓ Path revalidated");

    console.log(`🎉 AI generation completed successfully! Created ${createdCards.length} cards.`);
    
    return {
      success: true,
      count: createdCards.length,
      message: `Successfully generated ${createdCards.length} cards!`,
    };
  } catch (error) {
    console.error("❌ AI generation error:", error);
    
    if (error instanceof z.ZodError) {
      console.error("Validation error:", error.errors);
      return { success: false, error: error.errors[0].message };
    }
    
    if (error instanceof Error) {
      console.error("Error details:", {
        message: error.message,
        stack: error.stack,
      });
      return {
        success: false,
        error: error.message.includes("GEMINI_API_KEY")
          ? "AI service is not configured. Please set up your API key."
          : `Failed to generate cards: ${error.message}`,
      };
    }
    
    console.error("Unknown error type:", error);
    return {
      success: false,
      error: "An unexpected error occurred while generating cards",
    };
  }
}

/**
 * Check if AI is properly configured
 */
export async function checkAIConfigured() {
  return {
    configured: !!process.env.GEMINI_API_KEY,
  };
}

