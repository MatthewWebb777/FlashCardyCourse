# AI Card Generation Setup

FlashCardy Course includes **FREE AI-powered card generation** using Google Gemini AI.

## 🆓 Free Features

- Generate 5-50 flashcards instantly from any topic
- 1,500 free generations per day (plenty for most apps)
- No credit card required
- Production-ready

## 🚀 Quick Setup (2 minutes)

### Step 1: Get Your Free API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Get API Key"** or **"Create API Key"**
4. Copy your API key

### Step 2: Add to Environment Variables

Create or update your `.env.local` file:

```bash
GEMINI_API_KEY=your_api_key_here
```

### Step 3: Restart Your Dev Server

```bash
npm run dev
```

That's it! ✨

## 📊 Free Tier Limits

- **Requests per day:** 1,500
- **Requests per minute:** 15
- **Tokens per day:** 1 million

**What does this mean?**
- Each card generation uses ~1,000 tokens
- You can generate **1,000+ decks per day** for free
- Perfect for personal use or small-to-medium apps

## 🎯 How to Use

### Option 1: During Deck Creation

1. Go to **Create New Deck**
2. Enter title and description
3. Check **"Generate cards with AI (Free!)"**
4. Choose number of cards (5-50)
5. Click **Create Deck**
6. Wait 10-15 seconds - done! 🎉

### Option 2: Add to Existing Deck

1. Open any deck
2. Click **"Generate Cards with AI"** button
3. Choose number of cards
4. Click Generate
5. New cards appear instantly!

## 📝 Tips for Best Results

1. **Be specific in your title:**
   - ✅ Good: "Warhammer 40k Lore - Space Marines"
   - ❌ Bad: "Stuff"

2. **Add helpful description:**
   - ✅ Good: "Focus on Horus Heresy timeline, key battles, and character motivations"
   - ⚠️ OK: Leave blank for general topic coverage

3. **Start with fewer cards:**
   - Try 10 cards first to see quality
   - Generate more if needed

## 🔧 Troubleshooting

### "AI is not configured" Error

**Solution:** Make sure you added `GEMINI_API_KEY` to your `.env.local` file and restarted the server.

### "Failed to generate cards" Error

**Possible causes:**
1. Invalid API key - verify it's correct
2. Rate limit reached - wait 1 minute or try tomorrow
3. Network issue - check your internet connection

### Cards Are Low Quality

**Tips:**
- Add more details in the description field
- Be more specific about what you want to learn
- Try generating again (results vary slightly)

## 💰 Cost Information

**100% FREE** with these limits:
- 1,500 requests/day
- 15 requests/minute

**No credit card required!**

If you need more, you can:
1. Create multiple API keys (not recommended)
2. Upgrade to paid tier (starts at $0.075 per 1M tokens)
3. Switch to another service (Groq has 14,400/day free)

## 🔐 Security Notes

- ✅ API key is stored server-side only (never exposed to browser)
- ✅ User authentication required for all generations
- ✅ Rate limiting built into Google's service
- ✅ Content filtered by Google automatically

## 📚 Additional Resources

- [Google AI Studio](https://aistudio.google.com/)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Pricing & Quotas](https://ai.google.dev/pricing)

---

## 🎓 Example Topics That Work Great

- **Languages:** "Spanish Vocabulary - Food & Dining"
- **History:** "World War 2 - Key Battles and Dates"
- **Science:** "Biology - Cell Structure and Functions"
- **Gaming:** "Elden Ring - Boss Strategies and Lore"
- **Math:** "Grade 9 Algebra - Linear Equations"
- **Trivia:** "Marvel Cinematic Universe Timeline"

Have fun creating flashcards! 🚀


