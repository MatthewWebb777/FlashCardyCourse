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
    console.error('Global error:', error);
  }, [error]);

  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="max-w-2xl w-full">
            <div className="border rounded-lg p-8 bg-red-50">
              <h2 className="text-2xl font-bold mb-4 text-red-900">Application Error</h2>
              
              <div className="mb-6 p-4 bg-white rounded border border-red-200">
                <p className="font-semibold mb-2 text-red-900">Error Message:</p>
                <p className="text-sm text-red-800 mb-4">{error.message}</p>
                
                <details className="mt-4">
                  <summary className="cursor-pointer font-semibold text-red-900">
                    Stack Trace (click to expand)
                  </summary>
                  <pre className="text-xs mt-2 overflow-auto max-h-96 whitespace-pre-wrap break-words text-red-800">
                    {error.stack}
                  </pre>
                </details>
              </div>

              <div className="flex gap-4">
                <Button onClick={reset} className="bg-red-600 hover:bg-red-700">
                  Try again
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/">Go Home</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}

