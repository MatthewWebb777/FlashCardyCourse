import { pgTable, serial, text, timestamp, varchar, boolean, integer } from "drizzle-orm/pg-core";

// FlashCardy Course - Database Schema
// Auth is handled by Clerk, so user data is stored there

// Decks - Collections of flashcards created by users
export const decks = pgTable("decks", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(), // Clerk user ID
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Cards - Individual flashcards with front and back content
export const cards = pgTable("cards", {
  id: serial("id").primaryKey(),
  deckId: integer("deck_id").notNull().references(() => decks.id, { onDelete: "cascade" }),
  front: text("front").notNull(), // e.g., "Dog" or "When was the Battle of Hastings?"
  back: text("back").notNull(), // e.g., "Anjing" or "1066"
  position: integer("position").default(0), // Order position within deck
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Study Sessions - Track user progress and performance
export const studySessions = pgTable("study_sessions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(), // Clerk user ID
  deckId: integer("deck_id").notNull().references(() => decks.id, { onDelete: "cascade" }),
  cardId: integer("card_id").notNull().references(() => cards.id, { onDelete: "cascade" }),
  correct: boolean("correct").notNull(),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

