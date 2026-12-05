export const PAPER_BRIDGE_TITLE = "A paper bridge that holds a book.";
export const MAGNET_CLIP_TITLE = "Two magnets and a paper clip.";

export type StoredProject = {
  word: string;
  title: string;
};

export function normalizeWord(word: string) {
  return word.trim().toLocaleLowerCase("en");
}

export function fileStoredTitle(word: string, catalog: StoredProject[]) {
  const key = normalizeWord(word);
  if (!key) throw new Error("A pick needs a topic word.");

  const matches = catalog.filter((item) => normalizeWord(item.word) === key);
  if (matches.length === 0) {
    throw new Error(`No stored title is on file for “${word.trim()}”.`);
  }
  if (matches.length > 1) {
    throw new Error(`“${word.trim()}” has more than one stored title. TOPIC_PICK will not choose between them.`);
  }

  const title = matches[0]?.title ?? "";
  if (!title.trim()) throw new Error("The stored project title is empty.");

  for (const other of catalog) {
    if (normalizeWord(other.word) === key) continue;
    if (other.title === title) {
      throw new Error(`The title stored for “${key}” is also stored for “${other.word}”. TOPIC_PICK will not file a shared title.`);
    }
  }

  return title;
}

export function describeFiling(word: string, title: string) {
  return `Filed the stored title for ${word}: ${title} TOPIC_PICK copied that title only.`;
}
