'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to the console
    console.error('Deck page error:', error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="border rounded-lg p-8 bg-destructive/10">
          <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
          
          <div className="mb-6 p-4 bg-background rounded border">
            <p className="font-semibold mb-2">Error Details:</p>
            <pre className="text-sm overflow-auto max-h-96 whitespace-pre-wrap break-words">
              {error.message}
              {'\n\n'}
              {error.stack}
            </pre>
          </div>

          <div className="flex gap-4">
            <Button onClick={reset}>
              Try again
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

