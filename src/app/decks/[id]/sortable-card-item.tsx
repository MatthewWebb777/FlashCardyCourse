"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CardItem } from "./card-item";
import { GripVertical } from "lucide-react";

interface Card {
  id: number;
  deckId: number;
  front: string;
  back: string;
  position: number | null;
  createdAt: Date;
  updatedAt: Date;
}

interface SortableCardItemProps {
  card: Card;
  disabled?: boolean;
}

export function SortableCardItem({ card, disabled }: SortableCardItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="relative">
      <div className="absolute left-2 top-1/2 -translate-y-1/2 z-10">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 text-muted-foreground hover:text-foreground transition-colors touch-none"
          aria-label="Drag to reorder"
          disabled={disabled}
        >
          <GripVertical className="h-5 w-5" />
        </button>
      </div>
      <div className="pl-10">
        <CardItem card={card} />
      </div>
    </div>
  );
}

