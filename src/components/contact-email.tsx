'use client';

import { useEffect, useRef, useState } from 'react';

type CopyState = 'idle' | 'copying' | 'copied' | 'error';

// Support browsers without the asynchronous Clipboard API as a fallback.
function copyWithSelection(email: string): boolean {
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = email;
  field.readOnly = true;
  field.tabIndex = -1;
  field.setAttribute('aria-hidden', 'true');
  field.style.cssText = 'position:fixed;top:0;left:-9999px;font-size:16px;';
  document.body.appendChild(field);

  try {
    field.select();
    field.setSelectionRange(0, email.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  }
}

export function ContactEmail({ email }: { email: string }) {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  async function copyEmail() {
    if (copyState === 'copying') return;
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setCopyState('copying');
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      // A browser permission or embedded-page policy may block this API.
    }

    if (!copied) copied = copyWithSelection(email);
    setCopyState(copied ? 'copied' : 'error');
    if (copied) resetTimer.current = setTimeout(() => setCopyState('idle'), 4000);
  }

  return <div className="contact-email">
    <div className="contact-email-row">
      <a href={gmailUrl} target="_blank" rel="noopener noreferrer">
        {email}<span className="sr-only"> (opens Gmail Compose in a new tab)</span>
      </a>
      <button className="contact-email-copy" type="button" onClick={copyEmail} aria-disabled={copyState === 'copying'} aria-busy={copyState === 'copying'}>
        {copyState === 'copied' ? 'Copied!' : copyState === 'copying' ? 'Copying…' : 'Copy Email'}
      </button>
    </div>
    <a className="contact-email-app" href={`mailto:${email}`}>Open in Email App</a>
    <p className="contact-email-status" aria-live="polite" aria-atomic="true">
      {copyState === 'copied' ? 'Email copied to clipboard.' : copyState === 'error' ? 'Couldn’t copy automatically. Select the address above and copy it.' : ''}
    </p>
  </div>;
}
