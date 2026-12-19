import { Button } from '~/components/button';
import { useReducedMotion } from 'framer-motion';
import { DecoderText } from '~/components/decoder-text';
import { Transition } from '~/components/transition';
import { Divider } from '~/components/divider';
import { contactContent as enContact } from '~/data/site-content';
import { contactContent as zhContact } from '~/data/content/zh/site-content';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Icon } from '~/components/icon';
import { Input } from '~/components/input';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { useFormInput } from '~/hooks';
import { useHydrated } from '~/hooks/useHydrated';
import { useEffect, useRef, useState } from 'react';
import { baseMeta } from '~/utils/meta';
import { Form, useActionData, useLocation } from '@remix-run/react';
import { getLocaleFromPathname, localizePath } from '~/i18n/route';
import config from '~/config.json';
import {
  contactResult,
  validateContactFields,
  MAX_EMAIL_LENGTH,
  MAX_MESSAGE_LENGTH,
} from './contact-validation.js';

import styles from './contact.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Contact',
    description: enContact.metaDescription,
    path: '/contact',
  });
};

export const Contact = () => {
  const location = useLocation();
  const locale = getLocaleFromPathname(location.pathname);
  const content = locale === 'zh' ? zhContact : enContact;
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  const formRef = useRef();
  const feedbackRef = useRef();
  const routeActionData = useActionData();
  const [submissionResult, setSubmissionResult] = useState();
  const [sending, setSending] = useState(false);
  const submittingRef = useRef(false);
  const activeRequestRef = useRef();
  const actionData = submissionResult || routeActionData;
  const email = useFormInput(routeActionData?.values?.email || '');
  const message = useFormInput(routeActionData?.values?.message || '');
  const errors = !sending && actionData?.errors;

  useEffect(() => {
    if (!actionData || sending) return;
    const invalid =
      !actionData.success && formRef.current?.querySelector('[aria-invalid="true"]');
    (invalid || feedbackRef.current)?.focus();
  }, [actionData, sending]);

  useEffect(() => () => activeRequestRef.current?.abort(), []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current) return;
    const body = new FormData(event.currentTarget);
    const { errors, values } = validateContactFields(body, content);
    if (!event.currentTarget.elements.email.validity.valid && !errors.email) {
      errors.email = content.errorEmailInvalid;
    }
    if (Object.keys(errors).length) {
      setSubmissionResult({ errors, values });
      return;
    }

    submittingRef.current = true;
    setSending(true);
    setSubmissionResult(undefined);
    const controller = new AbortController();
    activeRequestRef.current = controller;
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(`/api/contact?locale=${locale}`, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      const payload = await response.json();
      const result = contactResult(response.ok, payload, content.failedMessage);
      setSubmissionResult(result.success ? result : { ...result, values });
    } catch {
      setSubmissionResult({ errors: { form: content.failedMessage } });
    } finally {
      clearTimeout(timeout);
      activeRequestRef.current = undefined;
      submittingRef.current = false;
      setSending(false);
    }
  }

  return (
    <Section className={styles.contact}>
      {actionData?.success && (
        <div className={styles.complete} role="status" tabIndex={-1} ref={feedbackRef}>
          <Heading level={3} as="h1">
            {content.successTitle}
          </Heading>
          <Text size="l" as="p">
            {content.successBody}
          </Text>
          <Button
            secondary
            iconHoverShift
            href={localizePath('/', locale)}
            icon="chevron-right"
          >
            {content.backLabel}
          </Button>
        </div>
      )}
      <Transition unmount in={!actionData?.success} timeout={reduced ? 0 : 350}>
        {({ status }) => (
          <Form
            data-status={status}
            inert={status === 'exiting' ? '' : undefined}
            className={styles.form}
            ref={formRef}
            method="post"
            noValidate={hydrated}
            onSubmit={handleSubmit}
            aria-busy={sending}
          >
            <Heading className={styles.title} level={3} as="h1">
              {hydrated && !reduced ? (
                <DecoderText key={locale} text={content.title} delay={300} />
              ) : (
                content.title
              )}
            </Heading>
            <Divider className={styles.divider} />
            <Input
              className={styles.botkiller}
              autoComplete="off"
              label="Name"
              name="name"
              maxLength={MAX_EMAIL_LENGTH}
            />
            <Input
              required
              className={styles.input}
              autoComplete="email"
              label={content.emailLabel}
              type="email"
              readOnly={sending}
              name="email"
              maxLength={MAX_EMAIL_LENGTH}
              {...email}
              error={
                (email.error && content.errorEmailInvalid) ||
                (email.value === actionData?.values?.email && errors?.email)
              }
            />
            <Input
              required
              multiline
              className={styles.input}
              autoComplete="off"
              label={content.messageLabel}
              readOnly={sending}
              name="message"
              maxLength={MAX_MESSAGE_LENGTH}
              {...message}
              error={
                (message.error && content.errorMessageRequired) ||
                (message.value === actionData?.values?.message && errors?.message)
              }
            />
            {errors?.form && (
              <div
                className={styles.formError}
                ref={feedbackRef}
                tabIndex={-1}
                role="alert"
              >
                <Icon className={styles.formErrorIcon} icon="error" />
                {errors.form}
              </div>
            )}
            <Button
              className={styles.button}
              disabled={sending}
              loading={sending}
              loadingText={content.sendingLabel}
              icon="send"
              type="submit"
            >
              {content.sendLabel}
            </Button>
            <p className={styles.privacyNote}>{content.privacyNote}</p>
            <div className={styles.directContact}>
              <p>{content.directContactLabel}</p>
              <div className={styles.directContactLinks}>
                <a href={`mailto:${config.email}`}>
                  {content.emailLinkLabel}: {config.email}
                </a>
                <a
                  href={`https://www.linkedin.com/in/${config.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content.linkedinLinkLabel}
                </a>
              </div>
            </div>
          </Form>
        )}
      </Transition>
      <Footer className={styles.footer} />
    </Section>
  );
};
