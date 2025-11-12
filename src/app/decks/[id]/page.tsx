import { auth } from "@clerk/nextjs/server";
import { RedirectToSignIn } from "@clerk/nextjs";
import { getDeckByIdAndUserId, getCardsByDeckId } from "@/db/queries";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import { CardItem } from "./card-item";
import { DeckHeader } from "./deck-header";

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

        <h1 className="text-4xl font-bold mb-2">{deck.title}</h1>
        {deck.description && (
          <p className="text-muted-foreground mb-4">{deck.description}</p>
        )}

        <div className="my-8 p-4 border rounded-lg bg-card">
          <p className="text-lg">📚 Total Cards: {deckCards.length}</p>
        </div>

        <h2 className="text-2xl font-semibold mb-4">Cards</h2>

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
          <div className="space-y-4">
            {deckCards.map((card) => (
              <div key={card.id} className="p-6 border rounded-lg bg-card">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-2">
                      Front
                    </div>
                    <div className="text-lg">{card.front}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-2">
                      Back
                    </div>
                    <div className="text-lg">{card.back}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

