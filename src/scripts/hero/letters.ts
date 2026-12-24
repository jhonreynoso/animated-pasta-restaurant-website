/** Very short words would otherwise grow until they cover the whole hero. */
const MIN_LETTERS = 4;

/** By code point: enough for words, which have accents but no combined emojis. */
export const splitLetters = (word: string) => Array.from(word);

/** Letters used to size the giant word so that it fills the width. */
export const letterCount = (word: string) => Math.max(splitLetters(word).length, MIN_LETTERS);
