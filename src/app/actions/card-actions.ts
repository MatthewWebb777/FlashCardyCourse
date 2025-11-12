'use server';

import { auth } from "@clerk/nextjs/server";
import { 
  createCard, 
  updateCard, 
  deleteCard, 
  getCardById,
  getDeckByIdAndUserId,
  updateDeck,
  updateCardPositions,
  getCardsByDeckId
} from "@/db/queries";
import { revalidatePath } from "next/cache";
import { z } from "zod";

// Validation schema for creating/updating a card
const cardSchema = z.object({
  front: z.string().min(1, "Front content is required").max(5000, "Front content is too long"),
  back: z.string().min(1, "Back content is required").max(5000, "Back content is too long"),
});

export type CardInput = z.infer<typeof cardSchema>;

export async function createCardAction(deckId: number, data: CardInput) {
  try {
    // Validate input
    const validated = cardSchema.parse(data);
    
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }
    
    // Verify the deck belongs to the user
    const deck = await getDeckByIdAndUserId(deckId, userId);
    if (!deck) {
      return { success: false, error: "Deck not found or unauthorized" };
    }
    
    // Create the card using query helper
    const card = await createCard({
      deckId,
      front: validated.front,
      back: validated.back,
    });
    
    // Update the deck's updatedAt timestamp
    await updateDeck(deckId, {});
    
    // Revalidate the deck page to show the new card
    revalidatePath(`/decks/${deckId}`);
    
    return { success: true, cardId: card.id };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    return { success: false, error: "Failed to create card" };
  }
}

export async function updateCardAction(cardId: number, deckId: number, data: CardInput) {
  try {
    // Validate input
    const validated = cardSchema.parse(data);
    
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }
    
    // Verify the deck belongs to the user
    const deck = await getDeckByIdAndUserId(deckId, userId);
    if (!deck) {
      return { success: false, error: "Deck not found or unauthorized" };
    }
    
    // Verify the card exists
    const card = await getCardById(cardId);
    if (!card || card.deckId !== deckId) {
      return { success: false, error: "Card not found" };
    }
    
    // Update the card using query helper
    await updateCard(cardId, {
      front: validated.front,
      back: validated.back,
    });
    
    // Update the deck's updatedAt timestamp
    await updateDeck(deckId, {});
    
    // Revalidate the deck page
    revalidatePath(`/decks/${deckId}`);
    
    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    return { success: false, error: "Failed to update card" };
  }
}

export async function deleteCardAction(cardId: number, deckId: number) {
  try {
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }
    
    // Verify the deck belongs to the user
    const deck = await getDeckByIdAndUserId(deckId, userId);
    if (!deck) {
      return { success: false, error: "Deck not found or unauthorized" };
    }
    
    // Verify the card exists and belongs to this deck
    const card = await getCardById(cardId);
    if (!card || card.deckId !== deckId) {
      return { success: false, error: "Card not found" };
    }
    
    // Delete the card using query helper
    await deleteCard(cardId);
    
    // Update the deck's updatedAt timestamp
    await updateDeck(deckId, {});
    
    // Revalidate the deck page
    revalidatePath(`/decks/${deckId}`);
    
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to delete card" };
  }
}

export async function reorderCardsAction(deckId: number, cardIds: number[]) {
  try {
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }
    
    // Verify the deck belongs to the user
    const deck = await getDeckByIdAndUserId(deckId, userId);
    if (!deck) {
      return { success: false, error: "Deck not found or unauthorized" };
    }
    
    // Verify all cards belong to this deck
    const deckCards = await getCardsByDeckId(deckId);
    const deckCardIds = new Set(deckCards.map(c => c.id));
    
    for (const cardId of cardIds) {
      if (!deckCardIds.has(cardId)) {
        return { success: false, error: "Invalid card ID" };
      }
    }
    
    // Update positions
    const updates = cardIds.map((id, index) => ({ id, position: index }));
    await updateCardPositions(updates);
    
    // Update the deck's updatedAt timestamp
    await updateDeck(deckId, {});
    
    // Revalidate the deck page
    revalidatePath(`/decks/${deckId}`);
    
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to reorder cards" };
  }
}


