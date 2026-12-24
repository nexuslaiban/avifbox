import { describe, expect, it } from 'vitest';
import { withPolicy } from '../../scripts/csp-header';
import { parseHeaders } from '../../scripts/site-check';

const POLICY = "default-src 'self';connect-src 'self'; script-src 'self' 'sha256-abc=';";
const page = (policy: string) => `<head><meta http-equiv="content-security-policy" content="${policy}"></head>`;
const pages = (...policies: string[]) => new Map(policies.map((policy, i) => [`page-${i}.html`, page(policy)]));

const HEADERS = `# A comment that names /* and stays.
/*
  X-Frame-Options: DENY

/_astro/*
  Cache-Control: public, max-age=31536000, immutable
`;

describe('the security policy as a header', () => {
  it('AC-139 gives every path the policy of the pages, closed to frames, and changes no other line', () => {
    const written = withPolicy(HEADERS, pages(POLICY, POLICY));

    expect(parseHeaders(written)).toEqual({
      '/*': {
        'Content-Security-Policy':
          "default-src 'self';connect-src 'self'; script-src 'self' 'sha256-abc='; frame-ancestors 'none'",
        'X-Frame-Options': 'DENY',
      },
      '/_astro/*': { 'Cache-Control': 'public, max-age=31536000, immutable' },
    });
    const added = written.split('\n').filter((line) => !HEADERS.split('\n').includes(line));
    expect(added).toHaveLength(1);
    expect(written.replace(`${added[0]}\n`, '')).toBe(HEADERS);
  });

  it('AC-139 stops at a page without a policy, naming it: the header would be the only one it has', () => {
    const some = pages(POLICY).set('bare.html', '<head></head>');
    expect(() => withPolicy(HEADERS, some)).toThrow('bare.html has no Content-Security-Policy');
  });

  it('AC-139 stops when two pages differ: one header would block the scripts of one of them', () => {
    expect(() => withPolicy(HEADERS, pages(POLICY, "default-src 'self'"))).toThrow(
      'page-1.html has another Content-Security-Policy than page-0.html',
    );
  });

  it('AC-139 stops when there is no page to take a policy from', () => {
    expect(() => withPolicy(HEADERS, new Map())).toThrow('the build has no page');
  });

  it('AC-139 stops when _headers has no rule for every path', () => {
    expect(() => withPolicy('/samples/*\n  X-Robots-Tag: noindex\n', pages(POLICY))).toThrow('_headers has no rule /*');
  });

  it('AC-139 stops at a line the host would skip for its length', () => {
    const fits = (hashes: number) => () =>
      withPolicy(HEADERS, pages(`script-src${` 'sha256-${'a'.repeat(43)}='`.repeat(hashes)}`));
    expect(fits(35)).not.toThrow();
    expect(fits(36)).toThrow(/longer than the 2000 characters the host reads/);
  });
});
