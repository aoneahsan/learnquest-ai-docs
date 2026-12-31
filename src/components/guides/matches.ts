/** One letter wrong, missing or extra still finds the word. */
function near(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}

const split = (text: string) => text.toLocaleLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);

/** Every word asked for stands in the text, or nearly so. */
export function matches(asked: string, text: string): boolean {
  const has = split(text);
  const whole = text.toLocaleLowerCase();
  return split(asked).every((word) => whole.includes(word) || (word.length > 3 && has.some((other) => near(word, other))));
}
