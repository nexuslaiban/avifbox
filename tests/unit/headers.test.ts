import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseHeaders } from '../../scripts/site-check';

/** `public/_headers`, read the way the live check reads it. */
const hostHeaders = () => parseHeaders(readFileSync(new URL('../../public/_headers', import.meta.url), 'utf8'));

describe('response headers', () => {
  it('AC-43 every path is served with HSTS for a year, for this host only and not preloaded', () => {
    expect(hostHeaders()['/*']['Strict-Transport-Security']).toBe('max-age=31536000');
  });

  it('AC-48 no page may be shown in a frame, on any site', () => {
    expect(hostHeaders()['/*']['X-Frame-Options']).toBe('DENY');
  });

  it('AC-111 keeps downloadable sample binaries out of page indexation', () => {
    expect(hostHeaders()['/samples/*']['X-Robots-Tag']).toBe('noindex');
    expect(hostHeaders()['/samples/*']['Cache-Control']).toBe('public, max-age=86400');
  });

  it('reads the file as the host does: the rules that were there are still found', () => {
    const rules = hostHeaders();
    expect(rules['/*']['X-Content-Type-Options']).toBe('nosniff');
    expect(rules['/_astro/*']['Cache-Control']).toBe('public, max-age=31536000, immutable');
  });
});
