import { auth } from "@clerk/nextjs/server";
import { RedirectToSignIn } from "@clerk/nextjs";
import { getDeckByIdAndUserId, getCardsByDeckId } from "@/db/queries";
import { notFound } from "next/navigation";
import { StudySession } from "./study-session";

interface StudyPageProps {
  params: Promise<{ id: string }>;
}

export default async function StudyPage({ params }: StudyPageProps) {
  const { userId } = await auth();
  const { id } = await params;

  if (!userId) {
    return <RedirectToSignIn />;
  }

  const deckId = parseInt(id);
  if (isNaN(deckId)) {
    notFound();
  }

  // Fetch the deck
  const deck = await getDeckByIdAndUserId(deckId, userId);

  if (!deck) {
    notFound();
  }

  // Fetch all cards for this deck
  const deckCards = await getCardsByDeckId(deckId);

  if (deckCards.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">No Cards to Study</h1>
          <p className="text-muted-foreground mb-6">
            This deck doesn't have any cards yet. Add some cards before starting a study session.
          </p>
        </div>
      </div>
    );
  }

  return <StudySession deck={deck} cards={deckCards} />;
}

