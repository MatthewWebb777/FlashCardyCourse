import { eq, desc, sql, and, asc } from "drizzle-orm";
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

export const getDecksWithCardCounts = async (userId: string) => {
  return await db
    .select({
      id: decks.id,
      title: decks.title,
      description: decks.description,
      createdAt: decks.createdAt,
      updatedAt: decks.updatedAt,
      cardCount: sql<number>`cast(count(${cards.id}) as integer)`,
    })
    .from(decks)
    .leftJoin(cards, eq(cards.deckId, decks.id))
    .where(eq(decks.userId, userId))
    .groupBy(decks.id)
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
  return result[0] || null;
};

export const getDeckByIdAndUserId = async (deckId: number, userId: string) => {
  const result = await db
    .select()
    .from(decks)
    .where(and(eq(decks.id, deckId), eq(decks.userId, userId)))
    .limit(1);
  return result[0] || null;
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
  const results = await db
    .select()
    .from(cards)
    .where(eq(cards.deckId, deckId));
  
  // Sort in JavaScript to handle null positions
  return results.sort((a, b) => {
    const posA = a.position ?? 999999;
    const posB = b.position ?? 999999;
    if (posA !== posB) return posA - posB;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
};

export const getNextCardPosition = async (deckId: number): Promise<number> => {
  const result = await db
    .select({ maxPosition: sql<number>`COALESCE(MAX(${cards.position}), -1)` })
    .from(cards)
    .where(eq(cards.deckId, deckId));
  return (result[0]?.maxPosition ?? -1) + 1;
};

export const createCard = async (data: {
  deckId: number;
  front: string;
  back: string;
}) => {
  const position = await getNextCardPosition(data.deckId);
  const result = await db.insert(cards).values({ ...data, position }).returning();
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
  position?: number;
}) => {
  const result = await db
    .update(cards)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(cards.id, cardId))
    .returning();
  return result[0];
};

export const updateCardPositions = async (updates: Array<{ id: number; position: number }>) => {
  // Update all card positions in a transaction-like manner
  for (const update of updates) {
    await db
      .update(cards)
      .set({ position: update.position, updatedAt: new Date() })
      .where(eq(cards.id, update.id));
  }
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

