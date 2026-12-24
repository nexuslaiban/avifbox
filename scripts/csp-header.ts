// The pages carry their security policy in a <meta> tag that Astro writes, with the hash of every inline
// script. The build puts the same policy into `dist/_headers`, so that each response has it as a header too.
// Browsers enforce both: a header that lacks one hash of the tag would stop every converter, so it is never
// written by hand.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const HEADER = 'Content-Security-Policy';
/** The host (wrangler 4.160) skips a longer line of `_headers`. */
const LONGEST_LINE = 2000;

const policyOf = (html: string): string | undefined =>
  /<meta http-equiv="content-security-policy" content="([^"]+)"/i.exec(html)?.[1];

/** `_headers` with the policy that all pages (file → HTML) share, given to every path. */
export function withPolicy(headers: string, pages: Map<string, string>): string {
  const [first] = pages.keys();
  if (!first) throw new Error('the build has no page to take a policy from');
  const policy = policyOf(pages.get(first)!);
  for (const [file, html] of pages) {
    const own = policyOf(html);
    if (!own) throw new Error(`${file} has no ${HEADER}`);
    if (own !== policy) throw new Error(`${file} has another ${HEADER} than ${first}: one header cannot fit both`);
  }
  // A <meta> tag cannot say who may frame the page; a header can.
  const line = `${HEADER}: ${policy!.replace(/;\s*$/, '')}; frame-ancestors 'none'`;
  if (line.length > LONGEST_LINE)
    throw new Error(`the ${HEADER} line is longer than the ${LONGEST_LINE} characters the host reads: ${line.length}`);
  if (!/^\/\*$/m.test(headers)) throw new Error('_headers has no rule /*');
  return headers.replace(/^\/\*$/m, (rule) => `${rule}\n  ${line}`);
}

/** The Astro integration: runs when `dist/` is complete, `_headers` and all pages in it. */
export const cspHeader = {
  name: 'csp-header',
  hooks: {
    'astro:build:done': ({ dir }: { dir: URL }) => {
      const files = readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.html'));
      const pages = new Map(files.map((file) => [file, readFileSync(new URL(file, dir), 'utf8')]));
      const target = new URL('_headers', dir);
      writeFileSync(target, withPolicy(readFileSync(target, 'utf8'), pages));
    },
  },
};
