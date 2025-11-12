"use client";

import Link from "next/link";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteDeckAction } from "@/app/actions/deck-actions";

interface DeckCardProps {
  deck: {
    id: number;
    title: string;
    description: string | null;
    cardCount: number;
    updatedAt: Date;
  };
}

export function DeckCard({ deck }: DeckCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation
    e.stopPropagation();

    if (!confirm(`Are you sure you want to delete "${deck.title}"? This action cannot be undone.`)) {
      return;
    }

    setIsDeleting(true);
    const result = await deleteDeckAction(deck.id);

    if (!result.success) {
      alert(result.error || "Failed to delete deck");
      setIsDeleting(false);
    }
    // If successful, the page will revalidate automatically
  };

  return (
    <div className="relative group">
      <Link
        href={`/decks/${deck.id}`}
        className="block p-6 border rounded-lg bg-card hover:border-primary transition-colors"
      >
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-semibold pr-8">{deck.title}</h3>
          <Button
            variant="ghost"
            size="icon"
            className="opacity-0 group-hover:opacity-100 transition-opacity -mt-2 -mr-2 text-muted-foreground hover:text-destructive"
            onClick={handleDelete}
            disabled={isDeleting}
            aria-label="Delete deck"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {deck.description || "No description"}
        </p>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>📚 {deck.cardCount} cards</span>
          <span className="text-xs">
            Updated {new Date(deck.updatedAt).toLocaleDateString()}
          </span>
        </div>
      </Link>
    </div>
  );
}

