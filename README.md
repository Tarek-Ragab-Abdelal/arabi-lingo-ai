# Arabi Lingo AI

A free English course for Arabic speakers that runs in the browser. Despite the name, there is no AI or chat in it: the lessons are fixed content shipped with the app, read aloud by the browser.

Live: https://tarek-ragab-abdelal.github.io/arabi-lingo-ai/

- **16 lessons in 4 levels**, from the alphabet and numbers to directions, travel and business meetings. Each lesson lists English words or phrases next to their Arabic meaning, with a Latin-letter pronunciation hint and example sentences, and ends with a short quiz.
- **9 graded reading passages** with an Arabic translation you can hide, and comprehension questions with explanations.
- **Every word and passage can be read aloud** with the browser's own speech engine (Web Speech API), so there are no audio files to host.
- **Progress stays on the device** in `localStorage`. No account, no backend.

The interface is right to left Arabic. English text is isolated in its own left to right boxes so punctuation stays where it belongs.

## Stack

React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix), React Router. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run it

```sh
npm ci
npm run dev        # http://localhost:8080
```

Build for the Pages path:

```sh
BASE_URL=/arabi-lingo-ai/ npm run build
```

## Where things live

- `src/data/lessons/` and `src/data/training/`: all course content, one file per lesson
- `src/data/levels.ts`: level names and descriptions
- `src/pages/`: home, lesson list, lesson, quiz, training list, training passage
- `src/components/WordPair.tsx`: the English and Arabic pair used across the app
- `src/hooks/useSpeech.ts`: read-aloud, one voice at a time
- `src/lib/progress.ts`: saving and reading quiz scores
