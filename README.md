# Arabi Lingo AI

A free English course for Arabic speakers that runs in the browser. Despite the name, there is no AI or chat in it: the lessons are fixed content shipped with the app, read aloud by the browser.

Live: https://tarek-ragab-abdelal.github.io/arabi-lingo-ai/

- **50 lessons in 5 levels**, from the alphabet and everyday vocabulary through core grammar to job interviews, emails, phrasal verbs and idioms. Each lesson lists English words or phrases next to their Arabic meaning, with a Latin-letter pronunciation hint and example sentences, and ends with a short quiz.
- **20 graded reading passages** with an Arabic translation you can hide, and comprehension questions with explanations.
- **Every word and passage can be read aloud** with the browser's own speech engine (Web Speech API), so there are no audio files to host.
- **Pronunciation practice with correction.** Say a word or phrase and the app marks each word you got right and underlines the ones to repeat. It uses the browser's own speech recognition (Web Speech API), free and with no key. Chrome, Edge and Safari support it; Firefox does not, and in Chrome the audio goes to the browser maker's speech service.
- **Progress stays on the device** in `localStorage`. No account, no backend.

All English in the course is American English, in spelling and in word choice (apartment, vacation, pants, check, fall). The pronunciation hints and the read-aloud voice are American too.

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
- `src/pages/`: home, lesson list, lesson, quiz, training list, training passage, pronunciation
- `src/lib/pronunciation.ts`: word-by-word comparison of what was heard with the target phrase
- `src/hooks/useSpeechRecognition.ts`: listening through the browser's speech recognition
- `src/components/TabBar.tsx`: the floating bottom bar on phones and tablets, with a highlight that slides to the open section
- `src/data/levels.ts`: level names, descriptions and each level's divider color
- `src/components/WordPair.tsx`: the English and Arabic pair used across the app
- `src/hooks/useSpeech.ts`: read-aloud, one voice at a time
- `src/lib/progress.ts`: saving and reading quiz scores
