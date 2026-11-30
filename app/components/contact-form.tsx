'use client';

import { useRef, useState } from 'react';

const EMAIL = 'Gunduorv29@gmail.com';

type Errors = {
  name?: string;
  email?: string;
  message?: string;
};

type Status = {
  text: string;
  state?: 'ok' | 'error';
};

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

function copyText(text: string, done: (copied: boolean) => void) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => done(true))
      .catch(() => done(fallbackCopy(text)));
  } else {
    done(fallbackCopy(text));
  }
}

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ text: '' });
  const [showFallbacks, setShowFallbacks] = useState(false);
  const [mailtoHref, setMailtoHref] = useState(`mailto:${EMAIL}`);
  const [gmailHref, setGmailHref] = useState(
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`
  );
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const trapRef = useRef<HTMLInputElement>(null);

  const validate = () => {
    const name = nameRef.current?.value.trim() ?? '';
    const email = emailRef.current?.value.trim() ?? '';
    const message = messageRef.current?.value.trim() ?? '';
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    const okMessage = message.length >= 20;

    const nextErrors: Errors = {};
    if (!name) nextErrors.name = 'Please enter your name.';
    if (!okEmail) nextErrors.email = 'Please enter a valid email address.';
    if (!okMessage) nextErrors.message = 'Please write at least 20 characters so I know what you need.';
    setErrors(nextErrors);

    const firstInvalid = !name ? nameRef.current : !okEmail ? emailRef.current : !okMessage ? messageRef.current : null;
    firstInvalid?.focus();
    return !firstInvalid;
  };

  const buildMessage = () => {
    const name = nameRef.current?.value.trim() ?? '';
    const email = emailRef.current?.value.trim() ?? '';
    const message = messageRef.current?.value.trim() ?? '';
    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\r\n\r\n${name}\r\n${email}`;

    return {
      text: `Subject: ${subject}\r\n\r\n${body}`,
      mailto: `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        EMAIL
      )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    };
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ text: '' });

    if (trapRef.current?.value) return;
    if (!validate()) {
      setStatus({ text: 'Please fix the fields marked above.', state: 'error' });
      setShowFallbacks(false);
      return;
    }

    const message = buildMessage();
    setMailtoHref(message.mailto);
    setGmailHref(message.gmail);
    setShowFallbacks(true);
    setStatus({
      text: 'Opening your email app. If nothing opens, use one of the options below.',
      state: 'ok'
    });

    try {
      window.location.href = message.mailto;
    } catch (error) {
      setStatus({
        text: 'Your email app could not be opened. Use one of the options below instead.',
        state: 'error'
      });
    }
  };

  const onCopyMessage = () => {
    if (!validate()) {
      setStatus({ text: 'Please fix the fields marked above.', state: 'error' });
      return;
    }

    const message = buildMessage();
    copyText(message.text, (copied) => {
      if (copied) {
        setStatus({
          text: `Message copied. Paste it into your email app and send it to ${EMAIL}.`,
          state: 'ok'
        });
        return;
      }

      messageRef.current?.focus();
      messageRef.current?.select();
      setStatus({
        text: 'Copy is unavailable. The message has been selected, so you can copy it manually.',
        state: 'error'
      });
    });
  };

  return (
    <form
      id="contact-form"
      className="contact-form grid gap-6 border-2 border-rule p-6 sm:p-8"
      data-mode="mailto"
      data-email={EMAIL}
      noValidate
      onSubmit={onSubmit}
    >
      <div className="form-field">
        <label htmlFor="f-name" className="block font-bold">
          Your name
        </label>
        <input
          ref={nameRef}
          id="f-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="field mt-1"
          aria-describedby="err-name"
          aria-invalid={errors.name ? true : undefined}
        />
        <p id="err-name" className="field-error" hidden={!errors.name}>
          {errors.name}
        </p>
      </div>

      <div className="form-field">
        <label htmlFor="f-email" className="block font-bold">
          Your email
        </label>
        <input
          ref={emailRef}
          id="f-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="field mt-1"
          aria-describedby="err-email"
          aria-invalid={errors.email ? true : undefined}
        />
        <p id="err-email" className="field-error" hidden={!errors.email}>
          {errors.email}
        </p>
      </div>

      <div className="form-field form-field--full">
        <label htmlFor="f-message" className="block font-bold">
          What are you building?
        </label>
        <textarea
          ref={messageRef}
          id="f-message"
          name="message"
          rows={6}
          required
          minLength={20}
          className="field mt-1"
          aria-describedby="err-message"
          aria-invalid={errors.message ? true : undefined}
        />
        <p id="err-message" className="field-error" hidden={!errors.message}>
          {errors.message}
        </p>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this field empty{' '}
          <input ref={trapRef} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" id="form-submit" className="btn btn-solid" data-track="form-submit">
          Open in my email app
        </button>
        <p className="mt-3 text-sm text-muted">
          This opens your email app with the message filled in. Nothing is sent until you press send there.
        </p>
        <p
          id="form-status"
          role="status"
          aria-live="polite"
          className="mt-4 min-h-[1.5rem] font-semibold data-[state=error]:text-red-700 data-[state=ok]:text-bronze dark:data-[state=error]:text-red-300"
          data-state={status.state}
        >
          {status.text}
        </p>
        <div id="form-fallbacks" className="form-fallbacks" role="group" aria-label="Email fallback options" hidden={!showFallbacks}>
          <p className="text-sm text-muted">If your email app did not open:</p>
          <div className="form-fallback-actions">
            <a id="mailto-fallback" className="btn btn-line !min-h-0 !px-4 !py-2" href={mailtoHref}>
              Open email app
            </a>
            <a
              id="gmail-fallback"
              className="btn btn-line !min-h-0 !px-4 !py-2"
              href={gmailHref}
              target="_blank"
              rel="noopener"
            >
              Use Gmail in browser
            </a>
            <button
              type="button"
              id="copy-message"
              className="btn btn-line !min-h-0 !px-4 !py-2"
              onClick={onCopyMessage}
            >
              Copy message
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

