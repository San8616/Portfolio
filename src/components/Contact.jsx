import { useEffect, useRef, useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { GlowCard } from './GlowCard';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getFieldError(el) {
  if (!el) return '';
  const value = el.value.trim();

  if (el.name === 'name') {
    if (!value) return 'Please enter your name.';
    if (value.length < 2) return 'Please enter at least 2 characters.';
  }
  if (el.name === 'email') {
    if (!value) return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(value)) {
      return 'Enter an email address in the format you@example.com.';
    }
  }
  if (el.name === 'subject') {
    if (!value) return 'Please enter a subject.';
    if (value.length < 3) return 'Please enter at least 3 characters.';
  }
  if (el.name === 'message') {
    if (!value) return 'Please enter your message.';
    if (value.length < 10) return 'Please enter at least 10 characters.';
  }
  return '';
}

function linkErrorId(el, errorId, shown) {
  if (!el || !errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) {
    el.setAttribute('aria-describedby', ids.join(' '));
  } else {
    el.removeAttribute('aria-describedby');
  }
}

export function Contact({ contact, social, personal }) {
  const formRef = useRef(null);
  const announcerRef = useRef(null);
  const announceTimerRef = useRef(null);
  const dirtyMapRef = useRef(new WeakMap());

  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitState, setSubmitState] = useState('idle'); // idle | submitting | success | error
  const [submitMessage, setSubmitMessage] = useState('');

  const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();
  const hasEmail = Boolean(social.email?.trim());
  const hasGithub = Boolean(social.github?.trim());
  const hasLinkedin = Boolean(social.linkedin?.trim());
  const hasAnyContactLink = hasEmail || hasGithub || hasLinkedin;

  useEffect(() => {
    const form = formRef.current;
    if (!form) return undefined;

    // Ensure every field explicitly starts with aria-invalid="false"
    // so Firefox/Safari don't prematurely announce empty required fields as invalid.
    form.querySelectorAll('input:not([type="checkbox"]), textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  const announce = (text) => {
    const region = announcerRef.current;
    if (!region) return;
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    region.textContent = '';
    announceTimerRef.current = setTimeout(() => {
      region.textContent = text;
    }, 500);
  };

  const syncFieldState = (el, shouldAnnounce = false) => {
    const errorMsg = getFieldError(el);
    const errorId = el.dataset.error;

    setErrors((prev) => (prev[el.name] === errorMsg ? prev : { ...prev, [el.name]: errorMsg }));

    if (errorMsg) {
      el.classList.add('user-invalid-fallback');
      el.setAttribute('aria-invalid', 'true');
      linkErrorId(el, errorId, true);
      if (shouldAnnounce) {
        const label = el.labels?.[0]?.textContent?.replace('*', '').trim() || el.name;
        announce(`${label}: ${errorMsg}`);
      }
    } else {
      el.classList.remove('user-invalid-fallback');
      el.setAttribute('aria-invalid', 'false');
      linkErrorId(el, errorId, false);
    }

    return errorMsg;
  };

  const handleChange = (event) => {
    const el = event.target;
    const { name, value } = el;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (submitState === 'error' || submitState === 'success') {
      setSubmitState('idle');
      setSubmitMessage('');
    }

    // Only clear errors while typing once a field has been blurred/submitted
    const state = dirtyMapRef.current.get(el) || { blurred: false };
    if (state.blurred || el.getAttribute('aria-invalid') === 'true') {
      const errorMsg = getFieldError(el);
      if (!errorMsg) {
        el.setCustomValidity('');
        syncFieldState(el, false);
      }
    }
  };

  const handleBlur = (event) => {
    const el = event.target;
    if (!el.name || !(el.name in values)) return;

    dirtyMapRef.current.set(el, { blurred: true });
    const msg = getFieldError(el);
    el.setCustomValidity(msg);
    syncFieldState(el, Boolean(msg));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const fieldNames = ['name', 'email', 'subject', 'message'];
    let firstInvalidEl = null;

    fieldNames.forEach((fieldName) => {
      const el = form.elements.namedItem(fieldName);
      if (!el) return;
      dirtyMapRef.current.set(el, { blurred: true });
      const msg = getFieldError(el);
      el.setCustomValidity(msg);
      const resultMsg = syncFieldState(el, false);
      if (resultMsg && !firstInvalidEl) {
        firstInvalidEl = el;
      }
    });

    if (firstInvalidEl) {
      firstInvalidEl.focus();
      return;
    }

    if (!accessKey) {
      setSubmitState('error');
      setSubmitMessage(
        'Contact form is not configured yet. Please add VITE_WEB3FORMS_ACCESS_KEY to your environment variables.'
      );
      return;
    }

    setSubmitState('submitting');
    setSubmitMessage('');

    try {
      const payload = new FormData(form);
      payload.set('access_key', accessKey);
      payload.set('from_name', `${personal.name} Portfolio`);

      const response = await fetch(contact.web3FormsEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: payload,
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (response.ok && data && data.success === true) {
        setSubmitState('success');
        setSubmitMessage('Message sent successfully. Thank you for reaching out!');
        setValues({ name: '', email: '', subject: '', message: '' });
        setErrors({ name: '', email: '', subject: '', message: '' });
        form.reset();

        fieldNames.forEach((fieldName) => {
          const el = form.elements.namedItem(fieldName);
          if (el) {
            dirtyMapRef.current.delete(el);
            el.setCustomValidity('');
            el.classList.remove('user-invalid-fallback');
            el.setAttribute('aria-invalid', 'false');
            linkErrorId(el, el.dataset.error, false);
          }
        });
      } else {
        setSubmitState('error');
        setSubmitMessage(
          (data && typeof data.message === 'string' && data.message) ||
            'Unable to send your message right now. Please try again shortly.'
        );
      }
    } catch {
      setSubmitState('error');
      setSubmitMessage(
        'Network error while sending your message. Please check your connection and try again.'
      );
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="07 / Contact"
          title={contact.heading}
          description={contact.subheading}
          id="contact-heading"
        />

        <div className={`grid gap-8 ${hasAnyContactLink ? 'lg:grid-cols-12 lg:items-start' : 'max-w-2xl'}`}>
          {hasAnyContactLink && (
            <div className="space-y-4 lg:col-span-5 lg:sticky lg:top-28">
              <Reveal>
                <p className="text-sm font-medium text-slate-400">
                  Direct contact &amp; profiles
                </p>
              </Reveal>

              {hasEmail && (
                <Reveal>
                  <GlowCard className="p-5">
                    <a
                      href={`mailto:${social.email}`}
                      className="group flex items-center justify-between gap-4"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300 transition-colors group-hover:border-indigo-400/50">
                          <Mail className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                            Email
                          </p>
                          <p className="mt-0.5 truncate text-sm font-medium text-slate-100 group-hover:text-indigo-200 sm:text-base">
                            {social.email}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-300"
                        aria-hidden="true"
                      />
                    </a>
                  </GlowCard>
                </Reveal>
              )}

              {hasLinkedin && (
                <Reveal delay={0.06}>
                  <GlowCard className="p-5">
                    <a
                      href={social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300 transition-colors group-hover:border-blue-400/50">
                          <LinkedInIcon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                            LinkedIn
                          </p>
                          <p className="mt-0.5 truncate text-sm font-medium text-slate-100 group-hover:text-blue-200 sm:text-base">
                            {social.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-300"
                        aria-hidden="true"
                      />
                    </a>
                  </GlowCard>
                </Reveal>
              )}

              {hasGithub && (
                <Reveal delay={0.12}>
                  <GlowCard className="p-5">
                    <a
                      href={social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300 transition-colors group-hover:border-purple-400/50">
                          <GitHubIcon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                            GitHub
                          </p>
                          <p className="mt-0.5 truncate text-sm font-medium text-slate-100 group-hover:text-purple-200 sm:text-base">
                            {social.github.replace(/^https?:\/\/(www\.)?/, '')}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300"
                        aria-hidden="true"
                      />
                    </a>
                  </GlowCard>
                </Reveal>
              )}
            </div>
          )}

          <Reveal className={hasAnyContactLink ? 'lg:col-span-7' : ''}>
            <GlowCard className="p-6 sm:p-8">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="contact-form-title"
                className="space-y-5"
              >
                <h3 id="contact-form-title" className="font-display text-xl font-semibold text-slate-50">
                  Send a Message
                </h3>

                {/* Honeypot anti-spam field hidden from assistive tech */}
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="botcheck">Leave this field blank</label>
                  <input
                    id="botcheck"
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium text-slate-200"
                    >
                      Name <span className="text-rose-400" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      enterKeyHint="next"
                      data-error="contact-name-error"
                      placeholder="Your name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="form-field-input"
                    />
                    <span id="contact-name-error" className="field-error-msg">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.name || 'Please enter your name.'}</span>
                    </span>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium text-slate-200"
                    >
                      Email <span className="text-rose-400" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={150}
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      data-error="contact-email-error"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="form-field-input"
                    />
                    <span id="contact-email-error" className="field-error-msg">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {errors.email || 'Enter an email address in the format you@example.com.'}
                      </span>
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-sm font-medium text-slate-200"
                  >
                    Subject <span className="text-rose-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={3}
                    maxLength={150}
                    enterKeyHint="next"
                    data-error="contact-subject-error"
                    placeholder="Role opportunity, collaboration, or question"
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="form-field-input"
                  />
                  <span id="contact-subject-error" className="field-error-msg">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.subject || 'Please enter a subject.'}</span>
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium text-slate-200"
                  >
                    Message <span className="text-rose-400" aria-hidden="true">*</span>
                  </label>
                  <span
                    id="contact-message-hint"
                    className="mb-1.5 block text-xs text-slate-400"
                  >
                    At least 10 characters.
                  </span>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    minLength={10}
                    maxLength={2000}
                    aria-describedby="contact-message-hint"
                    data-error="contact-message-error"
                    placeholder="Write your message here..."
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="form-field-input resize-y"
                  />
                  <span id="contact-message-error" className="field-error-msg">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.message || 'Please enter at least 10 characters.'}</span>
                  </span>
                </div>

                {/* Submission status banner */}
                {submitState === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitMessage}</span>
                  </div>
                )}

                {submitState === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-12px_rgba(99,102,241,0.75)] transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {submitState === 'submitting' ? (
                    <>
                      <progress aria-label="Sending message" className="loading-spinner" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

              {/* Single polite live region for blur validation announcements */}
              <div ref={announcerRef} aria-live="polite" className="visually-hidden" />
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

