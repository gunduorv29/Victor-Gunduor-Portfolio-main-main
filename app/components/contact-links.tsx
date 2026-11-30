'use client';

import { useEffect, useRef, useState } from 'react';

const EMAIL = 'Gunduorv29@gmail.com';

function fallbackCopy(text: string): boolean {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch (error) {
    copied = false;
  }
  document.body.removeChild(area);
  return copied;
}

export default function ContactLinks() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const scheduleReset = (delay: number) => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setCopied(false);
      setStatus('');
    }, delay);
  };

  const onCopy = async () => {
    let ok = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(EMAIL);
        ok = true;
      } catch (error) {
        ok = fallbackCopy(EMAIL);
      }
    } else {
      ok = fallbackCopy(EMAIL);
    }

    if (ok) {
      setCopied(true);
      setStatus('Email address copied.');
      scheduleReset(2200);
    } else {
      setCopied(false);
      setStatus('Copy is unavailable. You can use the email link.');
      scheduleReset(3200);
    }
  };

  return (
    <>
      <ul className="contact-links mt-8 text-lg">
        <li className="email-row">
          <a className="link" href={`mailto:${EMAIL}`} data-track="contact-email">
            {EMAIL}
          </a>
          <button
            type="button"
            id="copy-email"
            className="copy-email"
            data-copy={EMAIL}
            data-copied={copied ? 'true' : undefined}
            aria-label="Copy email address"
            onClick={onCopy}
          >
            <svg
              className="copy-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <svg
              className="copy-check"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </button>
        </li>
        <li>
          <a className="link" href="https://github.com/gunduorv29" rel="me noopener" data-track="contact-github">
            GitHub
          </a>
        </li>
        <li>
          <a
            className="link"
            href="https://www.linkedin.com/in/victor-gunduor-1b1781274"
            rel="me noopener"
            data-track="contact-linkedin"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a className="link" href="https://x.com/Lordgunduor" rel="me noopener" data-track="contact-x">
            X
          </a>
        </li>
        <li>
          <a className="link" href="https://wa.me/2349157505110" rel="noopener" data-track="contact-whatsapp">
            WhatsApp
          </a>
        </li>
      </ul>
      <p id="copy-status" className="sr-only" role="status" aria-live="polite">
        {status}
      </p>
    </>
  );
}
