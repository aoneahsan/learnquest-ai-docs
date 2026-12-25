import { execFileSync } from 'node:child_process';
import { relative } from 'node:path';

const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 2 ** 26 });

/** A guide without the settings block at its top, where the search summary lives. */
const text = (file: string) =>
  file
    .replace(/\r\n/g, '\n')
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .trim();

/**
 * The day a guide's own text last changed. A new search summary is a commit too, but it isn't news to a reader, so it
 * doesn't move the date on the page, in the feed or in the sitemap. Null for a guide with edits not committed yet.
 */
export function textChangedOn(filePath: string, content: string): string | null {
  const file = relative(process.cwd(), filePath).replaceAll('\\', '/');
  const commits = git('log', '--format=%h %cs', '--', file)
    .split('\n')
    .filter(Boolean)
    .map((line) => line.split(' ') as [string, string]);
  const now = text(content);
  let day: string | null = null;
  for (const [commit, date] of commits) {
    let then: string;
    try {
      then = text(git('show', `${commit}:${file}`));
    } catch {
      break; // The file had another name before this commit.
    }
    if (then !== now) break;
    day = date;
  }
  return day;
}
