import { Fragment } from "react";

/**
 * Arabic text that quotes English, like: ما معنى 'How are you?'؟
 * Each English run, with its own punctuation, is isolated left to right so
 * the question mark stays with the English and the Arabic ؟ stays at the end.
 */
// _ counts as English so fill-the-gap blanks stay inside their sentence
const LATIN_RUN = /[A-Za-z_][A-Za-z0-9_ '’,.!?:;-]*[A-Za-z0-9_.!?]|[A-Za-z]/g;

export const MixedText = ({ text }: { text: string }) => {
  const parts: (string | { en: string })[] = [];
  let last = 0;
  for (const match of text.matchAll(LATIN_RUN)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push({ en: match[0] });
    last = start + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));

  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <bdi key={i} dir="ltr" lang="en">
            {part.en}
          </bdi>
        ),
      )}
    </>
  );
};
