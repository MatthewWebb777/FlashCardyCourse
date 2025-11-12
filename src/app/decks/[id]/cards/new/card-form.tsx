"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { createCardAction, type CardInput } from "@/app/actions/card-actions";

interface CardFormProps {
  deckId: number;
}

export function CardForm({ deckId }: CardFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<CardInput>({
    front: "",
    back: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const result = await createCardAction(deckId, formData);

    if (result.success) {
      // Redirect back to the deck page
      router.push(`/decks/${deckId}`);
    } else {
      setError(result.error || "Failed to create card");
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="front">Front (Question) *</Label>
        <Textarea
          id="front"
          placeholder="e.g., What is the capital of France?"
          value={formData.front}
          onChange={(e) => setFormData({ ...formData, front: e.target.value })}
          required
          maxLength={5000}
          disabled={isSubmitting}
          rows={4}
        />
        <p className="text-xs text-muted-foreground">
          This is what you'll see when studying (the question or prompt)
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="back">Back (Answer) *</Label>
        <Textarea
          id="back"
          placeholder="e.g., Paris"
          value={formData.back}
          onChange={(e) => setFormData({ ...formData, back: e.target.value })}
          required
          maxLength={5000}
          disabled={isSubmitting}
          rows={4}
        />
        <p className="text-xs text-muted-foreground">
          This is the answer or information revealed after flipping the card
        </p>
      </div>

      {error && (
        <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive rounded-md">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create Card"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push(`/decks/${deckId}`)}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}


