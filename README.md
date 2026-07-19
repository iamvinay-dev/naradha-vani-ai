# నారధ వాణి AI — Naradha Vani AI (Free, Natural-Sounding Telugu Voice Calling Agent)

A Telugu voice-call style AI assistant for TTD pilgrims. Talks like a real person —
not a robot — listens with your mic, and replies out loud in a genuinely natural
Telugu voice. Powered by Groq (free) for the brain and Google Cloud TTS Chirp3-HD
(free tier) for the voice. 100% free to run and host.

## How it works
- **Frontend (`index.html`)**: the call screen. Uses `SpeechRecognition` (browser,
  free) to listen in Telugu, then plays back replies using a real natural voice
  (see below) instead of the robotic browser voice.
- **Brain — `api/chat.js`**: a Vercel serverless function. Holds your Groq API key
  privately and forwards the conversation to Groq's free LLM
  (`llama-3.3-70b-versatile`) with the Naradha Vani persona baked in.
- **Voice — `api/speak.js`**: a Vercel serverless function. Holds your Google Cloud
  API key privately and converts each reply into speech using **Chirp3-HD** — Google's
  newest, most human, emotionally expressive voice tier, which now supports Telugu.
  This is the fix for the "robotic" feeling — it sounds like a real person, not a
  text-to-speech engine.
- If Google TTS is ever unreachable, the app **automatically falls back** to the
  browser's built-in voice so the call never goes silent — but Google TTS is the
  primary voice you'll hear.
- Nothing costs money: Vercel Hobby plan (free), Groq API (free tier), Google Cloud
  TTS (1,000,000 characters/month free, forever, on Chirp3-HD), GitHub (free).

## Before you deploy — get your two free API keys

### 1. Groq key (the brain)
1. Go to https://console.groq.com and sign up (free, no card needed).
2. Click **API Keys** → **Create API Key**.
3. Copy the key (starts with `gsk_...`).

### 2. Google Cloud TTS key (the natural voice)
1. Go to https://console.cloud.google.com and create a project (free).
2. **Note:** Google requires a card or UPI prepayment (₹500–1000, refundable) to
   activate billing, even though Chirp3-HD's 1M characters/month is free. RuPay
   cards aren't fully supported for saved billing — use Visa/Mastercard or UPI.
   You can also use the **$300 / 90-day free trial** credit for new accounts, which
   covers this without touching your permanent free tier.
3. In the search bar, enable the **"Cloud Text-to-Speech API"**.
4. Go to **APIs & Services → Credentials → Create Credentials → API Key**.
5. Click the new key → **Restrict Key** → under "API restrictions" select only
   **Cloud Text-to-Speech API** (keeps the key safe even if it ever leaks).
6. Copy the key.

Keep both keys private — never put them directly in `index.html`. They only ever
live in Vercel's environment variables, read server-side by `api/chat.js` and
`api/speak.js`.

## Deploy to Vercel — step by step (all free)

### Option A: Deploy from GitHub (recommended)
1. Create a free GitHub account at https://github.com if you don't have one.
2. Create a new repository, e.g. `naradha-vani-ai`.
3. Upload all files from this folder into that repo (`index.html`, `api/chat.js`,
   `package.json`, `vercel.json`) — you can drag-and-drop them on the GitHub
   web page ("Add file" → "Upload files").
4. Go to https://vercel.com and sign up free using your GitHub account.
5. Click **Add New... → Project**, then select your `naradha-vani-ai` repo.
6. Framework Preset: choose **Other** (it's plain static + serverless, no build step needed).
7. Before clicking Deploy, open **Environment Variables** and add both:
   - Key: `GROQ_API_KEY` → Value: your `gsk_...` key from Groq
   - Key: `GOOGLE_TTS_API_KEY` → Value: your Google Cloud API key
8. Click **Deploy**. In ~30 seconds you'll get a free live URL like
   `https://naradha-vani-ai.vercel.app`.
9. Open it on your phone or laptop, tap **కాల్ ప్రారంభించండి**, allow microphone
   access, and start talking.

### Option B: Deploy from your computer with Vercel CLI
```bash
npm install -g vercel
cd naradha-vani-ai
vercel login
vercel
# When asked, link/create the project, accept defaults (no build command needed)
vercel env add GROQ_API_KEY
# paste your gsk_... key when prompted, choose "Production" (and Preview if you want)
vercel env add GOOGLE_TTS_API_KEY
# paste your Google Cloud API key when prompted
vercel --prod
```
You'll get your live `.vercel.app` URL at the end.

## Testing locally before deploying (optional)
```bash
npm install -g vercel
cd naradha-vani-ai
cp .env.example .env
# edit .env and paste your real GROQ_API_KEY and GOOGLE_TTS_API_KEY
vercel dev
```
Open the printed `http://localhost:3000` in Chrome and test the call.

## Important notes
- **Use Google Chrome** (desktop or Android) — it has the best Telugu (`te-IN`)
  speech recognition and speech synthesis support. Safari/iOS speech recognition
  is more limited; the app also has a **keyboard (⌨) fallback button** to type
  instead of speaking if voice recognition isn't available.
- **Microphone permission**: browsers only allow mic/audio after a user tap —
  that's why there's a "కాల్ ప్రారంభించండి" (Start Call) button before the call screen.
- **Free tier limits**: Groq's free tier has generous but not unlimited daily
  request limits. If you get heavy traffic, check https://console.groq.com for
  your current limits — you can request an increase or add a paid tier later.
- **Custom domain**: still free — Vercel lets you attach a domain you already
  own under Project → Settings → Domains. Without one, your `.vercel.app` URL
  works permanently for free.

## Customizing
- Change the persona/knowledge in `api/chat.js` → `SYSTEM_PROMPT`.
- Change the voice in `api/speak.js` → `DEFAULT_VOICE`. Try
  `te-IN-Chirp3-HD-Charon` for a calm male voice instead of the default warm
  female `te-IN-Chirp3-HD-Aoede`. Adjust `speakingRate` (0.8–1.2) to make it
  slower/faster, and `pitch` (-5 to +5) to tune the tone.
- Change colors/branding in `index.html` (Tailwind config at the top, matches
  your Stitch "Temple Modern" design: Deep Royal Blue `#0B3D91` + Gold `#FFD700`).
- Swap the avatar image URL in `index.html` for your own hosted image if you
  want a different Narada illustration.

## Next steps you could add later (still free)
- Log conversations to a free database (e.g. Supabase free tier) for analytics.
- Add a text-chat-only page (no voice) for users who prefer typing — the chat
  bubble UI from your Stitch export (image 3) can reuse the same `/api/chat`.
- Swap Groq's `llama-3.3-70b-versatile` for a smaller/faster free model like
  `llama-3.1-8b-instant` if you want quicker responses on lower-end phones.
