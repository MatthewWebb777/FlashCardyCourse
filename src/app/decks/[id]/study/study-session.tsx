"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { ChevronLeft, ChevronRight, RotateCcw, CheckCircle, XCircle, Shuffle } from "lucide-react";

interface StudySessionProps {
  deck: {
    id: number;
    title: string;
    description: string | null;
  };
  cards: Array<{
    id: number;
    front: string;
    back: string;
  }>;
}

export function StudySession({ deck, cards: initialCards }: StudySessionProps) {
  const [cards, setCards] = useState(initialCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [studiedCards, setStudiedCards] = useState<Set<number>>(new Set());
  const [showKeyboardHint, setShowKeyboardHint] = useState(true);

  const currentCard = cards[currentIndex];
  const progress = ((currentIndex + 1) / cards.length) * 100;
  const totalStudied = studiedCards.size;

  const shuffleCards = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    setCorrectCount(0);
    setIncorrectCount(0);
    setStudiedCards(new Set());
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setIsFlipped(false);
      // Small delay to let flip animation complete before changing card
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
      }, 300);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      // Small delay to let flip animation complete before changing card
      setTimeout(() => {
        setCurrentIndex(currentIndex - 1);
      }, 300);
    }
  };

  const handleCorrect = () => {
    setCorrectCount(correctCount + 1);
    setStudiedCards(new Set(studiedCards).add(currentCard.id));
    setIsFlipped(false);
    // Small delay to let flip animation complete before changing card
    setTimeout(() => {
      if (currentIndex < cards.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    }, 300);
  };

  const handleIncorrect = () => {
    setIncorrectCount(incorrectCount + 1);
    setStudiedCards(new Set(studiedCards).add(currentCard.id));
    setIsFlipped(false);
    // Small delay to let flip animation complete before changing card
    setTimeout(() => {
      if (currentIndex < cards.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    }, 300);
  };

  const handleReset = () => {
    setCards(initialCards);
    setCurrentIndex(0);
    setIsFlipped(false);
    setCorrectCount(0);
    setIncorrectCount(0);
    setStudiedCards(new Set());
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Ignore if user is typing in an input field
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          handlePrevious();
          break;
        case "ArrowRight":
          event.preventDefault();
          handleNext();
          break;
        case "Enter":
        case " ": // Spacebar
          event.preventDefault();
          handleFlip();
          break;
        case "s":
        case "S":
          event.preventDefault();
          shuffleCards();
          break;
        case "+":
        case "=": // Also works without shift
          event.preventDefault();
          if (isFlipped) {
            handleCorrect();
          }
          break;
        case "-":
        case "_":
          event.preventDefault();
          if (isFlipped) {
            handleIncorrect();
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentIndex, isFlipped, cards.length, correctCount, incorrectCount, studiedCards]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-primary/10">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <Link href={`/decks/${deck.id}`}>
                <Button variant="ghost">
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Back to Deck
                </Button>
              </Link>
              <Button onClick={shuffleCards} variant="outline">
                <Shuffle className="h-4 w-4 mr-2" />
                Shuffle Cards
              </Button>
            </div>
            <h1 className="text-3xl font-bold mb-2">{deck.title}</h1>
            <p className="text-muted-foreground">Study Session</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">
                Card {currentIndex + 1} of {cards.length}
              </span>
              <span className="text-muted-foreground">
                {totalStudied} studied
              </span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 border rounded-lg bg-card">
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                <span className="text-2xl font-bold">{correctCount}</span>
              </div>
              <div className="text-sm text-muted-foreground">Correct</div>
            </div>
            <div className="p-4 border rounded-lg bg-card">
              <div className="flex items-center gap-2 text-red-600">
                <XCircle className="h-5 w-5" />
                <span className="text-2xl font-bold">{incorrectCount}</span>
              </div>
              <div className="text-sm text-muted-foreground">Incorrect</div>
            </div>
          </div>

          {/* Flashcard */}
          <div
            className="relative h-96 mb-8 cursor-pointer perspective-1000"
            onClick={handleFlip}
          >
            <div
              className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                isFlipped ? "rotate-y-180" : ""
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden">
                <Card className="h-full p-8 flex flex-col items-center justify-center bg-white shadow-xl border-2">
                  <div className="text-center">
                    <div className="text-sm font-medium text-muted-foreground mb-4">
                      QUESTION
                    </div>
                    <div className="text-2xl font-semibold whitespace-pre-wrap">
                      {currentCard.front}
                    </div>
                  </div>
                  <div className="absolute bottom-6 text-sm text-muted-foreground">
                    Click to flip
                  </div>
                </Card>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180">
                <Card className="h-full p-8 flex flex-col items-center justify-center bg-primary/5 shadow-xl border-2 border-primary/20">
                  <div className="text-center">
                    <div className="text-sm font-medium text-muted-foreground mb-4">
                      ANSWER
                    </div>
                    <div className="text-2xl font-semibold whitespace-pre-wrap">
                      {currentCard.back}
                    </div>
                  </div>
                  <div className="absolute bottom-6 text-sm text-muted-foreground">
                    Click to flip back
                  </div>
                </Card>
              </div>
            </div>
          </div>

          {/* Controls */}
          {isFlipped ? (
            <div className="flex gap-4 mb-4">
              <Button
                onClick={handleIncorrect}
                variant="outline"
                className="flex-1 h-14 text-red-600 border-red-300 hover:bg-red-50"
              >
                <XCircle className="h-5 w-5 mr-2" />
                Incorrect
              </Button>
              <Button
                onClick={handleCorrect}
                className="flex-1 h-14 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                Correct
              </Button>
            </div>
          ) : (
            <div className="mb-4 h-14 flex items-center justify-center text-muted-foreground">
              Flip the card to see the answer
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              variant="outline"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>

            <Button onClick={handleReset} variant="ghost">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset Session
            </Button>

            <Button
              onClick={handleNext}
              disabled={currentIndex === cards.length - 1}
              variant="outline"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>

          {/* Completion Message */}
          {currentIndex === cards.length - 1 && studiedCards.has(currentCard.id) && (
            <div className="mt-8 p-6 border rounded-lg bg-card text-center">
              <h3 className="text-xl font-bold mb-2">🎉 Session Complete!</h3>
              <p className="text-muted-foreground mb-4">
                You've studied all {cards.length} cards in this deck.
              </p>
              <div className="flex gap-4 justify-center">
                <Button onClick={handleReset} variant="outline">
                  Study Again
                </Button>
                <Button asChild>
                  <Link href={`/decks/${deck.id}`}>Back to Deck</Link>
                </Button>
              </div>
            </div>
          )}

          {/* Keyboard Shortcuts Guide */}
          <div className="mt-8 p-4 border rounded-lg bg-card/50">
            <h4 className="text-sm font-semibold mb-3">⌨️ Keyboard Shortcuts</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div><kbd className="px-2 py-1 bg-muted rounded">←</kbd> Previous card</div>
              <div><kbd className="px-2 py-1 bg-muted rounded">→</kbd> Next card</div>
              <div><kbd className="px-2 py-1 bg-muted rounded">Enter</kbd> or <kbd className="px-2 py-1 bg-muted rounded">Space</kbd> Flip card</div>
              <div><kbd className="px-2 py-1 bg-muted rounded">S</kbd> Shuffle cards</div>
              <div><kbd className="px-2 py-1 bg-muted rounded">+</kbd> Mark correct</div>
              <div><kbd className="px-2 py-1 bg-muted rounded">-</kbd> Mark incorrect</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Keyboard Hint */}
      {showKeyboardHint && (
        <div className="fixed bottom-6 right-6 max-w-sm animate-in slide-in-from-bottom-5 fade-in duration-500">
          <div className="bg-primary text-primary-foreground rounded-lg shadow-2xl p-4 border-2 border-primary/20">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="text-2xl">⌨️</div>
                <div className="font-semibold">Keyboard Shortcuts Available!</div>
              </div>
              <button
                onClick={() => setShowKeyboardHint(false)}
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                aria-label="Close hint"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="text-sm text-primary-foreground/90 space-y-1">
              <div>Press <kbd className="px-1.5 py-0.5 bg-primary-foreground/20 rounded text-xs font-semibold">Space</kbd> to flip cards</div>
              <div>Use <kbd className="px-1.5 py-0.5 bg-primary-foreground/20 rounded text-xs font-semibold">← →</kbd> to navigate</div>
              <div>Press <kbd className="px-1.5 py-0.5 bg-primary-foreground/20 rounded text-xs font-semibold">+</kbd> or <kbd className="px-1.5 py-0.5 bg-primary-foreground/20 rounded text-xs font-semibold">-</kbd> to grade</div>
            </div>
          </div>
        </div>
      )}


      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}

