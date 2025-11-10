import { eq, desc } from "drizzle-orm";
import { db } from "./index";
import { decks, cards, studySessions } from "./schema";

// Deck queries
export const getDecksByUserId = async (userId: string) => {
  return await db
    .select()
    .from(decks)
    .where(eq(decks.userId, userId))
    .orderBy(desc(decks.createdAt));
};

export const createDeck = async (data: {
  userId: string;
  title: string;
  description?: string;
}) => {
  const result = await db.insert(decks).values(data).returning();
  return result[0];
};

export const getDeckById = async (deckId: number) => {
  const result = await db
    .select()
    .from(decks)
    .where(eq(decks.id, deckId))
    .limit(1);
  return result[0];
};

export const updateDeck = async (deckId: number, data: {
  title?: string;
  description?: string;
}) => {
  const result = await db
    .update(decks)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(decks.id, deckId))
    .returning();
  return result[0];
};

export const deleteDeck = async (deckId: number) => {
  await db.delete(decks).where(eq(decks.id, deckId));
};

// Card queries
export const getCardsByDeckId = async (deckId: number) => {
  return await db
    .select()
    .from(cards)
    .where(eq(cards.deckId, deckId))
    .orderBy(desc(cards.createdAt));
};

export const createCard = async (data: {
  deckId: number;
  front: string;
  back: string;
}) => {
  const result = await db.insert(cards).values(data).returning();
  return result[0];
};

export const getCardById = async (cardId: number) => {
  const result = await db
    .select()
    .from(cards)
    .where(eq(cards.id, cardId))
    .limit(1);
  return result[0];
};

export const updateCard = async (cardId: number, data: {
  front?: string;
  back?: string;
}) => {
  const result = await db
    .update(cards)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(cards.id, cardId))
    .returning();
  return result[0];
};

export const deleteCard = async (cardId: number) => {
  await db.delete(cards).where(eq(cards.id, cardId));
};

// Study session queries
export const createStudySession = async (data: {
  userId: string;
  deckId: number;
  cardId: number;
  correct: boolean;
}) => {
  const result = await db.insert(studySessions).values(data).returning();
  return result[0];
};

export const getStudySessionsByUser = async (userId: string) => {
  return await db
    .select()
    .from(studySessions)
    .where(eq(studySessions.userId, userId))
    .orderBy(desc(studySessions.completedAt));
};

export const getStudySessionsByDeck = async (
  userId: string,
  deckId: number
) => {
  return await db
    .select()
    .from(studySessions)
    .where(eq(studySessions.userId, userId))
    .where(eq(studySessions.deckId, deckId))
    .orderBy(desc(studySessions.completedAt));
};

