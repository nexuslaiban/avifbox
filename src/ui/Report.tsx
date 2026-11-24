import { SITE } from '../content/identity';
import type { Failure } from '../engine/errors';
import { parts, say } from '../i18n/say';
import { en, type UiMessages } from '../i18n/ui/en';
import { reportHref } from './report';

/**
 * Shown next to a failure. The site has no analytics and no error reporting, so this line is the only
 * way a failure in somebody's browser is ever heard of. The address is spelled out for a visitor whose
 * browser has no mail program to open.
 */
export function Report({ errors, messages: m = en }: { errors: Failure[]; messages?: UiMessages }) {
  const link = (
    <a href={reportHref(location.pathname, errors, navigator.userAgent, m)}>
      {say(m.lang, m.report.link, { email: SITE.email })}
    </a>
  );
  return <p class="cv-note cv-report">{parts(m.lang, m.report.line, { link })}</p>;
}
