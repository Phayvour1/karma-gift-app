# 🎁 Gift Karma

**Gift Karma** is a playful, AI-powered Christmas gift advisor that generates personalized gift suggestions based on a recipient's behavior throughout the year. Whether they've been a saint or a sinner, Gift Karma helps you find the perfect present—ranging from heartfelt treasures to petty lumps of coal.

## ✨ Features

- **Interactive Quiz Wizard**: A smooth, multi-step form to profile your recipient.
- **Karma Scoring**: Calculates a "Karma Score" based on good and bad deeds.
- **AI-Powered Suggestions**: Uses OpenAI (GPT-4o) to generate unique, context-aware gift ideas.
- **Tone Selection**: Choose the vibe of the suggestions:
  - ❤️ **Heartfelt**: Meaningful and personal.
  - 😈 **Petty**: Passive-aggressive but safe.
  - 🤪 **Stupid**: Funny gag gifts.
  - 💎 **Luxurious**: High-end treats.
  - 🛠️ **Practical**: Useful items.
- **Mock Data Fallback**: Robust error handling that switches to mock suggestions if the API quota is exceeded.
- **Responsive Design**: Beautifully crafted UI that works on all devices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **AI Integration**: [Vercel AI SDK](https://sdk.vercel.ai/docs) + [OpenAI](https://openai.com/)
- **Validation**: [Zod](https://zod.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

Follow these steps to get the project running on your local machine.

### Prerequisites

- Node.js 18+ installed.
- An OpenAI API Key.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/phayvour1/gift-karma.git
   cd gift-karma
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=sk-your-api-key-here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the app:**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```
gift-karma/
├── app/
│   ├── api/              # API Route Handlers (Gift generation)
│   ├── globals.css       # Global styles & Tailwind directives
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── quiz/             # Quiz Wizard components (Steps 1-5)
│   └── ui/               # Reusable UI components (Buttons, Inputs)
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
└── public/               # Static assets
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
