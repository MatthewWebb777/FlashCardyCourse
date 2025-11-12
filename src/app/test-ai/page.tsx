import { checkAIConfigured } from "@/app/actions/ai-actions";

export default async function TestAIPage() {
  const config = await checkAIConfigured();
  const hasKey = !!process.env.GEMINI_API_KEY;
  const keyPreview = process.env.GEMINI_API_KEY 
    ? `${process.env.GEMINI_API_KEY.substring(0, 10)}...` 
    : "Not set";

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">AI Configuration Test</h1>
      
      <div className="space-y-4">
        <div className="p-4 border rounded-lg">
          <h2 className="font-semibold mb-2">Environment Variable Check</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>GEMINI_API_KEY exists:</span>
              <span className={hasKey ? "text-green-600" : "text-red-600"}>
                {hasKey ? "✅ Yes" : "❌ No"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Key preview:</span>
              <span className="font-mono text-xs">{keyPreview}</span>
            </div>
            <div className="flex justify-between">
              <span>API configured:</span>
              <span className={config.configured ? "text-green-600" : "text-red-600"}>
                {config.configured ? "✅ Yes" : "❌ No"}
              </span>
            </div>
          </div>
        </div>

        {!hasKey && (
          <div className="p-4 bg-destructive/10 border border-destructive rounded-lg">
            <h3 className="font-semibold text-destructive mb-2">❌ API Key Not Found</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Get your free key at: <a href="https://aistudio.google.com/app/apikey" className="underline" target="_blank">Google AI Studio</a></li>
              <li>Create <code className="bg-black/10 px-1 rounded">.env.local</code> in project root</li>
              <li>Add: <code className="bg-black/10 px-1 rounded">GEMINI_API_KEY=your_key_here</code></li>
              <li>Restart your dev server: <code className="bg-black/10 px-1 rounded">npm run dev</code></li>
              <li>Refresh this page</li>
            </ol>
          </div>
        )}

        {hasKey && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h3 className="font-semibold text-green-700 mb-2">✅ API Key Configured!</h3>
            <p className="text-sm text-green-600">
              Your AI card generation should be working. Try creating a deck with AI enabled!
            </p>
          </div>
        )}

        <div className="p-4 border rounded-lg">
          <h3 className="font-semibold mb-2">Next Steps</h3>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Go to Dashboard</li>
            <li>Click "Create New Deck"</li>
            <li>Check "Generate cards with AI"</li>
            <li>Watch the terminal/console for detailed logs</li>
          </ul>
        </div>

        <div className="p-4 border rounded-lg bg-muted">
          <h3 className="font-semibold mb-2">📝 Debugging Tips</h3>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Check your terminal where <code className="bg-black/10 px-1 rounded">npm run dev</code> is running</li>
            <li>Look for emoji messages (🤖, ✓, ❌, 💾, etc.)</li>
            <li>Check browser console (F12) for client-side logs</li>
            <li>Verify .env.local is in the project root (not in src/)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}


