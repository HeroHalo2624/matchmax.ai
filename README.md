# ProfileMax AI 💘

> AI-optimized dating bios, prompts, and openers in seconds.

## Features

- 🎯 **3 Bio Versions** — Short, Medium, Bold
- 💬 **5 Opening Messages** — Tailored to your dating app
- 📝 **3 Hinge Prompt Answers** — When Hinge is selected
- 💡 **Profile Tips** — Specific to your situation
- 📋 **One-click Copy** — For every section
- 🌙 **Dark theme** — Premium, minimal design
- 📱 **Mobile-first** — Works beautifully on any device

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/profilemax-ai
cd profilemax-ai
npm install
```

### 2. Set Up Environment

```bash
cp .env.example .env.local
# Edit .env.local and add your Anthropic API key
```

`.env.local`:
```
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
```

Get your API key at [console.anthropic.com](https://console.anthropic.com)

### 3. Run Locally

```bash
npm run dev
# Open http://localhost:3000
```

### 4. Deploy to Vercel

**Option A: Vercel CLI**
```bash
npm i -g vercel
vercel --prod
```

**Option B: GitHub Integration**
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import Repo
3. Add `ANTHROPIC_API_KEY` in Environment Variables
4. Deploy 🚀

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **AI**: Anthropic Claude claude-opus-4-6
- **Deployment**: Vercel

## Customization

- Change the Buy Me a Coffee URL in `components/BuyMeCoffeeButton.tsx` and `components/Footer.tsx`
- Adjust the AI model in `app/api/generate/route.ts`
- Modify tones and app types in `components/InputForm.tsx`

## License

MIT
