import { auth } from "@clerk/nextjs/server";
import { RedirectToSignIn } from "@clerk/nextjs";
import { getDeckByIdAndUserId, getCardsByDeckId } from "@/db/queries";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import { SortableCardList } from "./sortable-card-list";
import { DeckHeader } from "./deck-header";
import { GenerateCardsButton } from "./generate-cards-button";

interface DeckPageProps {
  params: Promise<{ id: string }>;
}

export default async function DeckPage({ params }: DeckPageProps) {
  const { userId } = await auth();
  const { id } = await params;

  if (!userId) {
    return <RedirectToSignIn />;
  }

  const deckId = parseInt(id);
  if (isNaN(deckId)) {
    notFound();
  }

  // Fetch the deck using query helper (ensures it belongs to the user)
  const deck = await getDeckByIdAndUserId(deckId, userId);

  if (!deck) {
    notFound();
  }

  // Fetch all cards for this deck using query helper
  const deckCards = await getCardsByDeckId(deckId);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/dashboard">
          <Button variant="ghost" className="mb-4">
            ← Back to Dashboard
          </Button>
        </Link>

        <div className="flex justify-between items-start mb-8">
          <div className="flex-1">
            <DeckHeader deck={deck} />
          </div>
          <Button asChild className="ml-4 mt-1">
            <Link href={`/decks/${deck.id}/study`}>Study Now</Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 border rounded-lg bg-card">
            <div className="text-2xl font-bold">{deckCards.length}</div>
            <div className="text-sm text-muted-foreground">Total Cards</div>
          </div>
          <div className="p-4 border rounded-lg bg-card">
            <div className="text-2xl font-bold">0</div>
            <div className="text-sm text-muted-foreground">Cards Mastered</div>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-semibold">Cards</h2>
            <div className="flex gap-2 items-start">
              <GenerateCardsButton 
                deckId={deck.id} 
                deckTitle={deck.title}
                deckDescription={deck.description}
                count={20} 
              />
              <Button variant="outline" asChild>
                <Link href={`/decks/${deck.id}/cards/new`}>Add Card</Link>
              </Button>
            </div>
          </div>
        </div>

        {deckCards.length === 0 ? (
          <div className="text-center py-12 border rounded-lg bg-card">
            <h3 className="text-xl font-semibold mb-2">No Cards Yet</h3>
            <p className="text-muted-foreground mb-4">
              Add your first card to get started!
            </p>
            <Button asChild>
              <Link href={`/decks/${deck.id}/cards/new`}>Add Card</Link>
            </Button>
          </div>
        ) : (
          <SortableCardList initialCards={deckCards} deckId={deck.id} />
        )}
      </div>
    </div>
  );
}

