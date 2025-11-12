"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableCardItem } from "./sortable-card-item";
import { reorderCardsAction } from "@/app/actions/card-actions";

interface Card {
  id: number;
  deckId: number;
  front: string;
  back: string;
  position: number | null;
  createdAt: Date;
  updatedAt: Date;
}

interface SortableCardListProps {
  initialCards: Card[];
  deckId: number;
}

export function SortableCardList({ initialCards, deckId }: SortableCardListProps) {
  const [cards, setCards] = useState(initialCards);
  const [isSaving, setIsSaving] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Require 8px of movement before activating drag
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = cards.findIndex((card) => card.id === active.id);
    const newIndex = cards.findIndex((card) => card.id === over.id);

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    // Optimistically update the UI
    const newCards = arrayMove(cards, oldIndex, newIndex);
    setCards(newCards);

    // Save to server
    setIsSaving(true);
    const cardIds = newCards.map((card) => card.id);
    const result = await reorderCardsAction(deckId, cardIds);

    if (!result.success) {
      // Revert on error
      setCards(cards);
      alert(result.error || "Failed to reorder cards");
    }
    setIsSaving(false);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={cards} strategy={verticalListSortingStrategy}>
        <div className="space-y-4">
          {cards.map((card) => (
            <SortableCardItem key={card.id} card={card} disabled={isSaving} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

