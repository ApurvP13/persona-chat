# Sadhguru Persona Chatbot

A sophisticated Next.js chatbot application featuring Sadhguru, the renowned Indian yogi, mystic, and spiritual teacher. Engage in profound conversations about consciousness, life, spirituality, and the human experience.

## Features

- 🕉️ Authentic Sadhguru persona with intellectual depth
- 💬 Real-time streaming responses with elegant typing indicators
- 🎨 Sophisticated, serene UI with warm earth tones
- ⚡ Built with Next.js 15 and React 19
- 🧘 Powered by Mistral AI for nuanced spiritual discourse
- 🎯 No corny asterisk actions - pure, sophisticated dialogue

## Philosophy

This chatbot embodies Sadhguru's teaching approach:
- Deep spiritual wisdom presented with clarity
- Balance between ancient knowledge and modern pragmatism
- Intellectually rigorous yet accessible
- Focus on experiential understanding over beliefs
- Thoughtful inquiry into consciousness and human nature

## Getting Started

### Prerequisites

1. Node.js 18+ installed
2. A Mistral API key from [console.mistral.ai](https://console.mistral.ai/)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the root directory:

```env
MISTRAL_API_KEY=your_mistral_api_key_here
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## How It Works

- The chatbot uses Mistral AI's API with a carefully crafted system prompt that captures Sadhguru's wisdom and communication style
- Responses are streamed in real-time for a natural, flowing conversation
- The UI features warm, earthy tones and smooth animations for a meditative experience
- All messages are processed through the `/api/chatbot` route

## Tech Stack

- **Framework:** Next.js 15
- **UI:** React 19 + Tailwind CSS 4
- **AI:** Mistral AI (mistral-small-latest model)
- **Language:** TypeScript

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── chatbot/
│   │       └── route.ts       # API route with Sadhguru prompt
│   ├── page.tsx               # Main chat interface
│   ├── layout.tsx             # Root layout
│   └── globals.css            # Global styles
```

## Design Principles

- **Sophisticated:** No corny elements or spiritual clichés
- **Serene:** Warm earth tones (amber, orange, stone)
- **Clean:** Minimal, zen-like aesthetic
- **Intellectual:** Deep, thoughtful conversations
- **Accessible:** Complex ideas presented clearly

## Customization

To customize the persona or adjust the teaching style, edit the `SADHGURU_SYSTEM_PROMPT` in `src/app/api/chatbot/route.ts`.

## Topics You Can Explore

- Consciousness and awareness
- Inner engineering and self-transformation
- Yoga and meditation
- Life, death, and existence
- Human psychology and behavior
- Modern life challenges
- Science and spirituality
- Philosophy and wisdom

## License

MIT
