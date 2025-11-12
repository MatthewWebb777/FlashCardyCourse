'use server';

import { auth } from "@clerk/nextjs/server";
import { createDeck, deleteDeck, getDeckByIdAndUserId, updateDeck } from "@/db/queries";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

// Validation schema for creating a deck
const createDeckSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().max(1000, "Description is too long").optional(),
});

export type CreateDeckInput = z.infer<typeof createDeckSchema>;

export async function createDeckAction(data: CreateDeckInput) {
  try {
    // Validate input
    const validated = createDeckSchema.parse(data);
    
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }
    
    // Create the deck using query helper
    const deck = await createDeck({
      userId,
      title: validated.title,
      description: validated.description,
    });
    
    // Revalidate the dashboard to show the new deck
    revalidatePath("/dashboard");
    
    return { success: true, deckId: deck.id };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    return { success: false, error: "Failed to create deck" };
  }
}

export async function updateDeckAction(deckId: number, data: CreateDeckInput) {
  try {
    // Validate input
    const validated = createDeckSchema.parse(data);
    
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
    
    // Update the deck using query helper
    await updateDeck(deckId, {
      title: validated.title,
      description: validated.description,
    });
    
    // Revalidate both the dashboard and the deck page
    revalidatePath("/dashboard");
    revalidatePath(`/decks/${deckId}`);
    
    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    return { success: false, error: "Failed to update deck" };
  }
}

export async function deleteDeckAction(deckId: number) {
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
    
    // Delete the deck using query helper
    // Note: All associated cards are automatically deleted via cascade delete (schema.ts)
    await deleteDeck(deckId);
    
    // Revalidate the dashboard to remove the deleted deck
    revalidatePath("/dashboard");
    
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to delete deck" };
  }
}

