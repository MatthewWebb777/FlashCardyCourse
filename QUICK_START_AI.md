# 🚀 Quick Start: AI Card Generation

Get AI card generation working in 2 minutes!

## Step 1: Get Your Free API Key

1. Go to https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key" or "Get API Key"
4. Copy the key (starts with `AIza...`)

## Step 2: Add to Your Environment

Open or create `.env.local` in your project root and add:

```bash
GEMINI_API_KEY=YOUR_KEY_HERE
```

Replace `YOUR_KEY_HERE` with your actual API key.

## Step 3: Restart Your Server

If your dev server is running, stop it (Ctrl+C) and restart:

```bash
npm run dev
```

## Step 4: Try It Out!

### Option A: New Deck with AI
1. Go to http://localhost:3000/dashboard
2. Click "Create New Deck"
3. Enter: 
   - Title: "Warhammer 40k Trivia"
   - Description: "Focus on Space Marines and Horus Heresy"
4. Check "Generate cards with AI"
5. Set to 10 cards
6. Click "Create Deck"
7. Wait 10-15 seconds...
8. **BOOM!** 10 AI-generated cards! 🎉

### Option B: Add to Existing Deck
1. Open any existing deck
2. Click "Generate Cards with AI" button
3. Choose number of cards
4. Click "Generate"
5. New cards appear instantly!

## ✅ It's Working If...

- You see a checkbox "Generate cards with AI (Free!)" on create deck page
- You see "Generate Cards with AI" button on deck pages  
- Cards are created automatically after 10-15 seconds

## ❌ Troubleshooting

### "AI is not configured" error
- Make sure you added `GEMINI_API_KEY=...` to `.env.local`
- Restart your dev server (stop and `npm run dev`)
- Check there are no typos in the key

### Cards not generating
- Verify your API key at https://aistudio.google.com/app/apikey
- Check you have internet connection
- Look at terminal for error messages

### Rate limit error
- Free tier: 15 requests/minute, 1,500/day
- Wait 1 minute and try again

## 💡 Tips for Best Results

**Good titles:**
- ✅ "Spanish Food Vocabulary"  
- ✅ "World War 2 - Pacific Theater"
- ✅ "Python Programming - Loops and Functions"

**Helpful descriptions:**
- ✅ "Focus on basic greetings and common phrases"
- ✅ "Include key battles, dates, and commanders"
- ✅ "Cover for loops, while loops, and basic recursion"

**Less helpful:**
- ❌ Title: "Stuff"
- ❌ Description: (blank)

## 🎓 Example Topics That Work Great

Copy these to try it out:

**Title:** "Grade 9 Algebra"  
**Description:** "Linear equations, graphing, and solving for x"

**Title:** "The Witcher 3 - Monster Weaknesses"  
**Description:** "What oils, signs, and bombs work best against each monster type"

**Title:** "Medical Terminology Prefixes"  
**Description:** "Common medical prefixes used in anatomy and diagnosis"

---

**Need more help?** Check [AI_SETUP.md](./AI_SETUP.md) for detailed documentation!


