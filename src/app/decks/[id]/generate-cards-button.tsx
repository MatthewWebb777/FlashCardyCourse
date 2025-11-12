"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateCardsForDeckAction } from "@/app/actions/ai-actions";

interface GenerateCardsButtonProps {
  deckId: number;
}

export function GenerateCardsButton({ deckId }: GenerateCardsButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [cardCount, setCardCount] = useState(10);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    setSuccess(null);

    const result = await generateCardsForDeckAction(deckId, cardCount);

    if (result.success) {
      setSuccess(result.message || `Generated ${result.count} cards!`);
      setTimeout(() => {
        setIsOpen(false);
        setSuccess(null);
      }, 2000);
    } else {
      setError(result.error || "Failed to generate cards");
    }

    setIsGenerating(false);
  };

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        onClick={() => setIsOpen(true)}
        className="gap-2"
      >
        <Sparkles className="h-4 w-4" />
        Generate Cards with AI
      </Button>
    );
  }

  return (
    <div className="border rounded-lg p-4 space-y-4 bg-gradient-to-br from-primary/5 to-primary/10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Generate Cards with AI</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(false)}
          disabled={isGenerating}
        >
          Cancel
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor="aiCardCount">Number of cards to generate</Label>
        <div className="flex items-center gap-4">
          <Input
            id="aiCardCount"
            type="number"
            min={5}
            max={50}
            value={cardCount}
            onChange={(e) => setCardCount(parseInt(e.target.value) || 10)}
            disabled={isGenerating}
            className="w-24"
          />
          <span className="text-sm text-muted-foreground">(5-50 cards)</span>
        </div>
        <p className="text-xs text-muted-foreground">
          ✨ AI will create {cardCount} new educational flashcards based on your deck's topic
        </p>
      </div>

      {success && (
        <div className="p-3 text-sm text-primary bg-primary/10 border border-primary rounded-md">
          {success}
        </div>
      )}

      {error && (
        <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive rounded-md">
          {error}
        </div>
      )}

      <Button
        onClick={handleGenerate}
        disabled={isGenerating}
        className="w-full"
      >
        {isGenerating ? (
          <>Generating {cardCount} cards...</>
        ) : (
          <>
            <Sparkles className="h-4 w-4 mr-2" />
            Generate {cardCount} Cards
          </>
        )}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        This uses free AI and typically takes 10-15 seconds
      </p>
    </div>
  );
}


